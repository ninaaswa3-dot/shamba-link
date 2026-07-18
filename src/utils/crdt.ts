// Last-Write-Wins (LWW) Element Register Conflict-Free Replicated Data Type (CRDT)
// Handles distributed state merges and vector clock replication diagnostics

export type VectorClock = Record<string, number>;

export interface CRDTValue<T> {
  value: T;
  timestamp: number;
  client: string;
}

export class LWWRegister<T> {
  public state: CRDTValue<T>;

  constructor(initialValue: T, client: string) {
    this.state = {
      value: initialValue,
      timestamp: Date.now(),
      client
    };
  }

  // Update the value with a new timestamp
  public set(value: T, client: string) {
    this.state = {
      value,
      timestamp: Date.now(),
      client
    };
  }

  // Merges two LWWRegisters by selecting the higher timestamp (last writer wins)
  // Tie-breaker: lexical comparison of client names if timestamps are identical
  public merge(other: CRDTValue<T>): boolean {
    if (other.timestamp > this.state.timestamp) {
      this.state = other;
      return true; // value updated
    }
    
    if (other.timestamp === this.state.timestamp) {
      if (other.client > this.state.client) {
        this.state = other;
        return true; // tie broken
      }
    }
    
    return false; // retained local value
  }
}

// Simulated CRDT state conflict detector between offline browser IndexedDB cache
// and the remote platform state. Used to prompt manual merging diffs.
export interface SyncConflict {
  id: string;
  field: string;
  local: {
    value: any;
    timestamp: number;
    clock: VectorClock;
  };
  remote: {
    value: any;
    timestamp: number;
    clock: VectorClock;
  };
}

export function detectConflicts(
  localList: any[],
  remoteList: any[],
  localClient: string,
  remoteClient: string
): SyncConflict[] {
  const conflicts: SyncConflict[] = [];

  localList.forEach((localItem) => {
    const remoteItem = remoteList.find((r) => r.id === localItem.id);
    if (!remoteItem) return; // Only verify edits to existing items

    // Compare fields (price, quantity, title)
    const fieldsToCompare = ['price', 'quantity', 'title'];
    fieldsToCompare.forEach((field) => {
      const localVal = localItem[field];
      const remoteVal = remoteItem[field];

      if (localVal !== remoteVal) {
        // Concurrently modified!
        conflicts.push({
          id: localItem.id,
          field,
          local: {
            value: localVal,
            timestamp: localItem.updated_at || Date.now() - 10000,
            clock: { [localClient]: (localItem.version || 1) + 1 }
          },
          remote: {
            value: remoteVal,
            timestamp: remoteItem.updated_at || Date.now() - 20000,
            clock: { [remoteClient]: remoteItem.version || 1 }
          }
        });
      }
    });
  });

  return conflicts;
}
