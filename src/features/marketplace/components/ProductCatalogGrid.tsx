import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Leaf, MapPin, Star, ShieldCheck } from 'lucide-react';

export interface Product {
  id: string;
  title: string;
  farmerName: string;
  pricePerKg: number;
  availableKg: number;
  location: string;
  rating: number;
  image: string;
  badges: string[];
  isVerified: boolean;
  isOrganic: boolean;
}

export interface ProductCatalogGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCatalogGrid: React.FC<ProductCatalogGridProps> = ({
  products,
  onProductClick,
  onAddToCart,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence>
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: index * 0.04, duration: 0.35 }}
            onHoverStart={() => setHoveredId(product.id)}
            onHoverEnd={() => setHoveredId(null)}
            className="group relative h-full"
          >
            <div
              onClick={() => onProductClick(product)}
              className="agri-glass-card h-full flex flex-col overflow-hidden bg-white/92 border border-emerald-300/40 hover:border-emerald-500/70 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Image Section */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-emerald-100/60">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                  {product.isVerified && (
                    <span className="inline-flex items-center gap-1 bg-emerald-700 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md backdrop-blur-md">
                      <ShieldCheck className="w-3 h-3 text-emerald-300" /> Verified Producer
                    </span>
                  )}
                  {product.isOrganic && (
                    <span className="inline-flex items-center gap-1 bg-white/95 text-emerald-900 border border-emerald-300 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md">
                      <Leaf className="w-3 h-3 text-emerald-600" /> Organic
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3 z-10">
                  <span className="bg-slate-950/90 text-white border border-white/20 text-xs font-mono font-extrabold px-3 py-1 rounded-xl shadow-md">
                    KES {product.pricePerKg.toLocaleString()} / kg
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-base sm:text-lg font-extrabold text-slate-900 line-clamp-1 group-hover:text-emerald-700 transition-colors">
                      {product.title}
                    </h4>
                    <div className="flex items-center gap-1 bg-amber-100/90 border border-amber-300 px-2 py-0.5 rounded-lg shrink-0">
                      <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                      <span className="text-xs font-mono font-extrabold text-amber-950">{product.rating}</span>
                    </div>
                  </div>

                  <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                    <span className="font-extrabold text-slate-900">{product.farmerName}</span>
                    <span className="w-1 h-1 rounded-full bg-emerald-500" />
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{product.location}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-emerald-100 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-extrabold tracking-wider">Available</span>
                    <span className="text-sm font-mono font-extrabold text-slate-900">{product.availableKg.toLocaleString()} kg</span>
                  </div>

                  <button
                    className="w-10 h-10 rounded-xl glass-glow-button p-0 shadow-md hover:scale-105 transition-transform flex items-center justify-center cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    title="Add to Cart"
                  >
                    <ShoppingCart className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Glowing active outline */}
            <AnimatePresence>
              {hoveredId === product.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute -inset-0.5 border-2 border-emerald-500/40 rounded-[28px] pointer-events-none shadow-[0_0_24px_rgba(16,185,129,0.25)] z-0"
                />
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
