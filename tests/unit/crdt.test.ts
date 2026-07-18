import { describe, it, expect, vi } from 'vitest';
import { LWWRegister, detectConflicts, SyncConflict } from '../../src/utils/crdt';

describe('CRDT LWWRegister & Conflict Detection Unit Tests', () => {
  describe('LWWRegister', () => {
    it('should initialize with value, client, and timestamp', () => {
      const reg = new LWWRegister('initial-value', 'client-a');
      expect(reg.state.value).toBe('initial-value');
      expect(reg.state.client).toBe('client-a');
      expect(reg.state.timestamp).toBeLessThanOrEqual(Date.now());
    });

    it('should update the value with set', () => {
      const reg = new LWWRegister('value-1', 'client-a');
      
      // Wait slightly or force distinct timestamps if needed, but let's test set
      reg.set('value-2', 'client-a');
      expect(reg.state.value).toBe('value-2');
      expect(reg.state.client).toBe('client-a');
    });

    it('should merge another register with a newer timestamp', () => {
      const reg = new LWWRegister('local-val', 'client-a');
      const remoteState = {
        value: 'remote-val',
        timestamp: Date.now() + 5000,
        client: 'client-b'
      };

      const updated = reg.merge(remoteState);
      expect(updated).toBe(true);
      expect(reg.state.value).toBe('remote-val');
      expect(reg.state.client).toBe('client-b');
    });

    it('should ignore another register with an older timestamp', () => {
      const reg = new LWWRegister('local-val', 'client-a');
      const remoteState = {
        value: 'remote-val',
        timestamp: Date.now() - 5000,
        client: 'client-b'
      };

      const updated = reg.merge(remoteState);
      expect(updated).toBe(false);
      expect(reg.state.value).toBe('local-val');
      expect(reg.state.client).toBe('client-a');
    });

    it('should resolve identical timestamps using client lexical sorting as a tie-breaker', () => {
      const timestamp = Date.now();
      const reg = new LWWRegister('value-a', 'client-a');
      reg.state.timestamp = timestamp; // lock timestamp

      // client-b has same timestamp but client-b > client-a lexically
      const remoteStateB = {
        value: 'value-b',
        timestamp,
        client: 'client-b'
      };

      const updatedToB = reg.merge(remoteStateB);
      expect(updatedToB).toBe(true);
      expect(reg.state.value).toBe('value-b');
      expect(reg.state.client).toBe('client-b');

      // client-a has same timestamp but client-a < client-b lexically, should not update
      const remoteStateA = {
        value: 'value-a-again',
        timestamp,
        client: 'client-a'
      };

      const updatedToA = reg.merge(remoteStateA);
      expect(updatedToA).toBe(false);
      expect(reg.state.value).toBe('value-b'); // stays value-b
    });
  });

  describe('detectConflicts', () => {
    it('should return no conflicts if lists match or are empty', () => {
      const local = [
        { id: '1', title: 'Eggs', price: 450, quantity: 15, updated_at: 1000 }
      ];
      const remote = [
        { id: '1', title: 'Eggs', price: 450, quantity: 15, updated_at: 1000 }
      ];

      const conflicts = detectConflicts(local, remote, 'client-local', 'client-remote');
      expect(conflicts).toHaveLength(0);
    });

    it('should detect field mismatches as conflicts', () => {
      const local = [
        { id: '1', title: 'Eggs', price: 400, quantity: 15, updated_at: 2000, version: 2 }
      ];
      const remote = [
        { id: '1', title: 'Eggs', price: 450, quantity: 15, updated_at: 1000, version: 1 }
      ];

      const conflicts = detectConflicts(local, remote, 'client-local', 'client-remote');
      expect(conflicts).toHaveLength(1);
      const conf = conflicts[0];
      expect(conf.id).toBe('1');
      expect(conf.field).toBe('price');
      expect(conf.local.value).toBe(400);
      expect(conf.remote.value).toBe(450);
      expect(conf.local.clock['client-local']).toBe(3); // (version 2) + 1
      expect(conf.remote.clock['client-remote']).toBe(1); // remote version
    });

    it('should ignore local items that do not exist remotely', () => {
      const local = [
        { id: '1', title: 'Eggs', price: 450, quantity: 15 },
        { id: '2', title: 'Rabbits', price: 1200, quantity: 5 }
      ];
      const remote = [
        { id: '1', title: 'Eggs', price: 450, quantity: 15 }
      ];

      const conflicts = detectConflicts(local, remote, 'client-local', 'client-remote');
      expect(conflicts).toHaveLength(0); // Item 2 is only local, no conflict is expected for new additions
    });
  });
});
