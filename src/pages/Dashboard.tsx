import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { Store, Eye, MessageCircle, TrendingUp } from 'lucide-react';
import { StatCard } from './dashboard/components/StatCard';
import { RecentActivityFeed } from './dashboard/components/RecentActivityFeed';
import { QuickActions } from './dashboard/components/QuickActions';
import { ActiveListingsTable } from './dashboard/components/ActiveListingsTable';
import { DashboardHero } from './dashboard/components/DashboardHero';
import { motion } from 'motion/react';

export default function Dashboard() {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const listings = useAppStore((state) => state.listings);
  const chats = useAppStore((state) => state.chats);

  // Active Profile
  const farmerProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  
  // Data Aggregation
  const farmerListings = listings.filter(l => l.farmer_id === farmerProfile.id);
  const activeListings = farmerListings.filter(l => l.status === 'active');
  const farmerChats = chats.filter(c => c.farmer_id === farmerProfile.id);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 pb-12 w-full max-w-[1400px] mx-auto px-4 md:px-8"
    >
      {/* Premium Hero Section */}
      <DashboardHero />

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Listings" 
          value={activeListings.length} 
          icon={Store} 
          trend={12} 
        />
        <StatCard 
          title="Total Views" 
          value="1,248" 
          icon={Eye} 
          trend={8} 
        />
        <StatCard 
          title="Pending Inquiries" 
          value={farmerChats.length} 
          icon={MessageCircle} 
          trend={-2} 
        />
        <StatCard 
          title="Conversion Rate" 
          value="4.2%" 
          icon={TrendingUp} 
          trend={1.4} 
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (Lists & Tables) */}
        <div className="lg:col-span-8 space-y-8">
          <ActiveListingsTable />
        </div>

        {/* Right Column (Activity & Actions) */}
        <div className="lg:col-span-4 space-y-8 flex flex-col">
          <QuickActions />
          <RecentActivityFeed />
        </div>
      </div>
    </motion.div>
  );
}
