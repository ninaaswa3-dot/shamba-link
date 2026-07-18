import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock idb module
vi.mock('../../src/lib/idb', () => {
  let mockQueue: any[] = [];
  let mockListings: any[] = [];
  let mockRFQs: any[] = [];
  let mockOffers: any[] = [];
  return {
    initDB: vi.fn().mockResolvedValue({}),
    addToSyncQueue: vi.fn().mockImplementation(async (op) => { mockQueue.push(op); }),
    getSyncQueue: vi.fn().mockImplementation(async () => mockQueue),
    removeFromSyncQueue: vi.fn().mockImplementation(async (id) => { mockQueue = mockQueue.filter(q => q.id !== id); }),
    cacheListings: vi.fn().mockImplementation(async (list) => { mockListings = list; }),
    getCachedListings: vi.fn().mockImplementation(async () => mockListings),
    cacheRFQs: vi.fn().mockImplementation(async (list) => { mockRFQs = list; }),
    getCachedRFQs: vi.fn().mockImplementation(async () => mockRFQs),
    cacheOffers: vi.fn().mockImplementation(async (list) => { mockOffers = list; }),
    getCachedOffers: vi.fn().mockImplementation(async () => mockOffers),
  };
});

// Mock supabase module
vi.mock('../../src/lib/supabase', () => {
  return {
    supabase: {
      auth: {
        signUp: vi.fn(),
        signInWithOtp: vi.fn(),
        verifyOtp: vi.fn(),
        signOut: vi.fn(),
      },
      from: vi.fn().mockReturnValue({
        select: vi.fn().mockResolvedValue({ data: [], error: null }),
        insert: vi.fn().mockResolvedValue({ data: null, error: null }),
        update: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            neq: vi.fn().mockResolvedValue({ data: null, error: null }),
            then: vi.fn().mockImplementation((resolve) => resolve({ data: null, error: null })),
          }),
        }),
      }),
      rpc: vi.fn().mockResolvedValue({ data: null, error: null }),
    }
  };
});

import { useAppStore } from '../../src/store/useAppStore';

describe('Zustand Store Hydration & State Integration Tests', () => {
  beforeEach(() => {
    // Reset store to defaults before each test
    useAppStore.setState({
      isOffline: false,
      userRole: 'farmer',
      currentUserId: 'farmer-1',
      theme: 'dark',
      notifications: [],
      chats: [],
      escrows: [],
      listings: [],
      rfqs: [],
      offers: [],
      syncQueue: [],
      pendingConflicts: []
    });
  });

  it('should initialize with correct default state', () => {
    const state = useAppStore.getState();
    expect(state.userRole).toBe('farmer');
    expect(state.currentUserId).toBe('farmer-1');
    expect(state.theme).toBe('dark');
    expect(state.isOffline).toBe(false);
    expect(state.syncQueue).toEqual([]);
  });

  it('should toggle theme and store it', () => {
    const store = useAppStore.getState();
    store.toggleTheme();
    expect(useAppStore.getState().theme).toBe('light');
    
    store.toggleTheme();
    expect(useAppStore.getState().theme).toBe('dark');
  });

  it('should update role and set corresponding user ID', () => {
    const store = useAppStore.getState();
    
    store.setUserRole('b2b_buyer');
    expect(useAppStore.getState().userRole).toBe('b2b_buyer');
    expect(useAppStore.getState().currentUserId).toBe('b2b-1');

    store.setUserRole('buyer');
    expect(useAppStore.getState().userRole).toBe('buyer');
    expect(useAppStore.getState().currentUserId).toBe('buyer-1');
  });

  it('should add notifications and clear them', () => {
    const store = useAppStore.getState();
    store.addNotification('Title A', 'Description A', 'system');
    
    let state = useAppStore.getState();
    expect(state.notifications).toHaveLength(1);
    expect(state.notifications[0].title).toBe('Title A');
    
    store.addNotification('Title B', 'Description B', 'b2b');
    state = useAppStore.getState();
    expect(state.notifications).toHaveLength(2);
    expect(state.notifications[0].title).toBe('Title B'); // Front of array

    store.clearAllNotifications();
    expect(useAppStore.getState().notifications).toHaveLength(0);
  });

  it('should optimistic UI add listing and queue sync operation when offline', async () => {
    const store = useAppStore.getState();
    // Simulate offline
    useAppStore.setState({ isOffline: true });

    const newListingData = {
      farmer_id: 'farmer-1',
      title: 'Batch C3 Broilers',
      description: 'Organic broilers',
      price: 500,
      unit: 'pcs',
      quantity: 80,
      listing_type: 'project' as const,
      ready_date: '2026-08-30',
      deposit_percentage: 20,
      image_url: '/dummy.jpg'
    };

    const tempId = await store.addListing(newListingData);
    expect(tempId).toBeDefined();

    const state = useAppStore.getState();
    // Verification: Optimistic UI updated
    const addedListing = state.listings.find(l => l.id === tempId);
    expect(addedListing).toBeDefined();
    expect(addedListing?.title).toBe('Batch C3 Broilers');
    expect(addedListing?.status).toBe('pending_payment');

    // Verification: Sync queue has the 'create' operation
    expect(state.syncQueue).toHaveLength(1);
    expect(state.syncQueue[0].operation).toBe('create');
    expect(state.syncQueue[0].entity_id).toBe(tempId);
    expect(state.syncQueue[0].entity_type).toBe('listings');
  });

  it('should reserve units, update listing quantity and record in blockchain', async () => {
    const initialListings = [
      {
        id: 'list-project-1',
        farmer_id: 'farmer-1',
        title: 'Project Listing Test',
        description: 'Desc',
        price: 1000,
        unit: 'pcs',
        quantity: 50,
        listing_type: 'project' as const,
        ready_date: '2026-09-01',
        deposit_percentage: 10,
        status: 'active' as const,
        image_url: '/img.jpg',
        created_at: new Date().toISOString()
      }
    ];

    useAppStore.setState({ listings: initialListings });
    const store = useAppStore.getState();

    // Reserve 10 units
    await store.reserveProjectUnits('list-project-1', 10, 'buyer-1');

    const state = useAppStore.getState();
    const updatedListing = state.listings.find(l => l.id === 'list-project-1');
    // Listing quantity updated
    expect(updatedListing?.quantity).toBe(40);

    // Blockchain transaction recorded
    // In our blockchain implementation, pendingTransactions gets added
    expect(state.blockchain.pendingTransactions).toHaveLength(1);
    const tx = state.blockchain.pendingTransactions[0];
    expect(tx.sender).toBe('buyer-1');
    expect(tx.recipient).toBe('farmer-1');
    expect(tx.amount).toBe(1000 * 10 * 0.1); // price * units * deposit percentage (10%) = 1000
  });

  it('should release escrow and pay farmer balance (excluding 5% commission)', () => {
    const initialProfiles = [
      {
        id: 'farmer-abc',
        full_name: 'Mama Beatrice',
        phone_number: '254711223344',
        county: 'Kiambu',
        role: 'farmer' as const,
        verified_status: true,
        balance: 0,
        created_at: new Date().toISOString()
      }
    ];
    const initialEscrows = [
      {
        id: 'esc-test-1',
        title: 'Cobb 500 deposit',
        totalAmount: 10000,
        depositAmount: 2000,
        farmerId: 'farmer-abc',
        buyerId: 'buyer-1',
        readyDate: '2026-09-15',
        status: 'locked' as const,
        timestamp: Date.now()
      }
    ];

    useAppStore.setState({ profiles: initialProfiles, escrows: initialEscrows });
    const store = useAppStore.getState();

    store.releaseEscrow('esc-test-1');

    const state = useAppStore.getState();
    const escrow = state.escrows.find(e => e.id === 'esc-test-1');
    expect(escrow?.status).toBe('released');

    const farmer = state.profiles.find(p => p.id === 'farmer-abc');
    // Farmer should receive depositAmount * 0.95 (5% commission deduction)
    // 2000 * 0.95 = 1900
    expect(farmer?.balance).toBe(1900);
  });
});
