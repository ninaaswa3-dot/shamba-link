import { describe, it, expect } from 'vitest';
import CurrencyTransfer, { Checkmark } from '../../src/components/CurrencyTransfer';

describe('CurrencyTransfer Component', () => {
  it('exports CurrencyTransfer default component and Checkmark', () => {
    expect(CurrencyTransfer).toBeDefined();
    expect(Checkmark).toBeDefined();
    expect(typeof CurrencyTransfer).toBe('function');
    expect(typeof Checkmark).toBe('function');
  });
});
