import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { SyncOperation, Listing, B2BRFQ, RFQOffer } from '../types';

interface ShambaDB extends DBSchema {
  sync_queue: {
    key: string;
    value: SyncOperation;
  };
  listings_cache: {
    key: string;
    value: Listing;
  };
  rfqs_cache: {
    key: string;
    value: B2BRFQ;
  };
  offers_cache: {
    key: string;
    value: RFQOffer;
  };
}

let dbPromise: Promise<IDBPDatabase<ShambaDB>>;

/**
 * Initializes the IndexedDB for offline-first data caching and sync queuing.
 */
export const initDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<ShambaDB>('ShambaLinkDB_v2', 1, {
      upgrade(db) {
        db.createObjectStore('sync_queue', { keyPath: 'id' });
        db.createObjectStore('listings_cache', { keyPath: 'id' });
        db.createObjectStore('rfqs_cache', { keyPath: 'id' });
        db.createObjectStore('offers_cache', { keyPath: 'id' });
      },
    });
  }
  return dbPromise;
};

// Queue Operations
export const addToSyncQueue = async (operation: SyncOperation) => {
  const db = await initDB();
  await db.put('sync_queue', operation);
};

export const getSyncQueue = async () => {
  const db = await initDB();
  return await db.getAll('sync_queue');
};

export const removeFromSyncQueue = async (id: string) => {
  const db = await initDB();
  await db.delete('sync_queue', id);
};

// Cache Operations - Listings
export const cacheListings = async (listings: Listing[]) => {
  const db = await initDB();
  const tx = db.transaction('listings_cache', 'readwrite');
  await Promise.all(listings.map((l) => tx.store.put(l)));
  await tx.done;
};

export const getCachedListings = async () => {
  const db = await initDB();
  return await db.getAll('listings_cache');
};

// Cache Operations - RFQs
export const cacheRFQs = async (rfqs: B2BRFQ[]) => {
  const db = await initDB();
  const tx = db.transaction('rfqs_cache', 'readwrite');
  await Promise.all(rfqs.map((r) => tx.store.put(r)));
  await tx.done;
};

export const getCachedRFQs = async () => {
  const db = await initDB();
  return await db.getAll('rfqs_cache');
};

// Cache Operations - Offers
export const cacheOffers = async (offers: RFQOffer[]) => {
  const db = await initDB();
  const tx = db.transaction('offers_cache', 'readwrite');
  await Promise.all(offers.map((o) => tx.store.put(o)));
  await tx.done;
};

export const getCachedOffers = async () => {
  const db = await initDB();
  return await db.getAll('offers_cache');
};
