import { openDB, IDBPDatabase } from 'idb';

export interface SyncOperation {
  id: string;
  url: string;
  method: string;
  headers: Record<string, string>;
  body: any;
  timestamp: number;
  retries: number;
  status: 'pending' | 'failed' | 'completed';
}

const DB_NAME = 'MavunoSyncDB';
const STORE_NAME = 'sync_queue';
const DB_VERSION = 1;

class SyncManager {
  private dbPromise: Promise<IDBPDatabase>;
  private isOnline: boolean;
  private isSyncing: boolean = false;

  constructor() {
    this.isOnline = navigator.onLine;
    this.dbPromise = this.initDB();

    window.addEventListener('online', this.handleOnline);
    window.addEventListener('offline', this.handleOffline);

    // Initial check
    if (this.isOnline) {
      this.sync();
    }
  }

  private async initDB() {
    return openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('by-status', 'status');
          store.createIndex('by-timestamp', 'timestamp');
        }
      },
    });
  }

  private handleOnline = () => {
    console.log('[SyncManager] Network online. Starting sync...');
    this.isOnline = true;
    this.sync();
  };

  private handleOffline = () => {
    console.log('[SyncManager] Network offline. Requests will be queued.');
    this.isOnline = false;
  };

  public async queueOperation(
    url: string,
    method: string,
    body: any,
    headers: Record<string, string> = {}
  ): Promise<string> {
    const db = await this.dbPromise;
    const operation: SyncOperation = {
      id: crypto.randomUUID(),
      url,
      method,
      headers,
      body,
      timestamp: Date.now(),
      retries: 0,
      status: 'pending',
    };

    await db.put(STORE_NAME, operation);
    console.log(`[SyncManager] Queued operation ${operation.id}`);

    if (this.isOnline) {
      this.sync();
    }

    return operation.id;
  }

  public async getQueue(): Promise<SyncOperation[]> {
    const db = await this.dbPromise;
    return db.getAllFromIndex(STORE_NAME, 'by-status', 'pending');
  }

  public async sync() {
    if (this.isSyncing || !this.isOnline) return;
    
    this.isSyncing = true;
    try {
      const queue = await this.getQueue();
      if (queue.length === 0) {
        this.isSyncing = false;
        return;
      }

      console.log(`[SyncManager] Syncing ${queue.length} operations...`);
      const db = await this.dbPromise;

      // Sort by timestamp
      queue.sort((a, b) => a.timestamp - b.timestamp);

      for (const op of queue) {
        try {
          const response = await fetch(op.url, {
            method: op.method,
            headers: {
              ...op.headers,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(op.body),
          });

          if (response.ok || response.status < 500) {
            // Success or client error (don't retry client errors)
            op.status = 'completed';
            await db.delete(STORE_NAME, op.id);
            console.log(`[SyncManager] Successfully synced ${op.id}`);
          } else {
            throw new Error(`Server returned ${response.status}`);
          }
        } catch (err) {
          console.error(`[SyncManager] Failed to sync ${op.id}`, err);
          op.retries += 1;
          
          if (op.retries >= 5) {
            op.status = 'failed';
          }
          
          await db.put(STORE_NAME, op);
        }
      }
    } finally {
      this.isSyncing = false;
    }
  }

  public async clearFailedOperations() {
    const db = await this.dbPromise;
    const failed = await db.getAllFromIndex(STORE_NAME, 'by-status', 'failed');
    
    const tx = db.transaction(STORE_NAME, 'readwrite');
    failed.forEach(op => {
      tx.store.delete(op.id);
    });
    
    await tx.done;
    console.log(`[SyncManager] Cleared ${failed.length} failed operations.`);
  }
}

export const syncManager = new SyncManager();
