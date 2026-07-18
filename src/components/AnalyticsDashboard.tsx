import React, { useState } from 'react';
import { generatePoultryGrowthCurve, calculateGestationSchedule, GrowthPoint, GestationSchedule } from '../utils/analytics';
import { LineChart, Calendar, HelpCircle, Activity, Settings, TrendingUp, User, ChevronRight, Award } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function AnalyticsDashboard() {
  const [activeSubTab, setActiveSubTab] = useState<'poultry' | 'rabbit'>('poultry');

  const listings = useAppStore((state) => state.listings);
  const actualWeights = useAppStore((state) => state.actualWeights);

  // Poultry Listings
  const poultryListings = listings.filter(l => 
    l.title.toLowerCase().includes('broiler') || 
    l.title.toLowerCase().includes('poultry') || 
    l.title.toLowerCase().includes('cobb') || 
    l.id === 'list-1'
  );
  const [selectedPoultryId, setSelectedPoultryId] = useState<string>(poultryListings[0]?.id || 'list-1');

  // Poultry State
  const [fcrConstant, setFcrConstant] = useState(1.6);
  const growthCurve = generatePoultryGrowthCurve(fcrConstant);

  // Rabbit Listings
  const rabbitListings = listings.filter(l => l.title.toLowerCase().includes('rabbit'));
  const [selectedRabbitId, setSelectedRabbitId] = useState<string>('');

  // Rabbit State
  const [breedingDateStr, setBreedingDateStr] = useState(new Date().toISOString().split('T')[0]);
  const [doeName, setDoeName] = useState('Bella Flemish');
  const breedingDateTimestamp = breedingDateStr ? new Date(breedingDateStr).getTime() : Date.now();

  const selectedRabbitListing = rabbitListings.find(l => l.id === selectedRabbitId);
  
  let schedule = calculateGestationSchedule(breedingDateTimestamp);
  
  if (selectedRabbitListing && selectedRabbitListing.ready_date) {
    const readyTimestamp = new Date(selectedRabbitListing.ready_date).getTime();
    const MS_IN_DAY = 24 * 60 * 60 * 1000;
    
    schedule = {
      breedingDate: readyTimestamp - 73 * MS_IN_DAY,
      palpationDate: (readyTimestamp - 73 * MS_IN_DAY) + 12 * MS_IN_DAY,
      nestBoxDate: (readyTimestamp - 73 * MS_IN_DAY) + 28 * MS_IN_DAY,
      kindlingDate: readyTimestamp - 59 * MS_IN_DAY,
      weaningDate: readyTimestamp - 28 * MS_IN_DAY,
      marketingDate: readyTimestamp
    };
  }

  // SVG Chart Dimensions
  const chartWidth = 520;
  const chartHeight = 220;
  const chartPadding = 30;

  // Compute SVG plotting coords for growth weights
  const maxWeight = Math.max(...growthCurve.map((g) => g.expectedWeight));
  const maxDay = 42;

  const pointsString = growthCurve
    .map((g) => {
      const x = chartPadding + (g.day / maxDay) * (chartWidth - 2 * chartPadding);
      const y = chartHeight - chartPadding - (g.expectedWeight / maxWeight) * (chartHeight - 2 * chartPadding);
      return `${x},${y}`;
    })
    .join(' ');

  const selectedWeights = actualWeights[selectedPoultryId] || [];
  const actualPoints = selectedWeights.map((weight, i) => {
    const day = i * 7;
    const x = chartPadding + (day / maxDay) * (chartWidth - 2 * chartPadding);
    const y = chartHeight - chartPadding - (weight / maxWeight) * (chartHeight - 2 * chartPadding);
    return { day, weight, x, y };
  });

  return (
    <div className="space-y-6 text-white select-none animate-in fade-in duration-300">
      
      {/* Tab select header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/5 pb-4">
        <div>
          <h3 className="text-base font-black text-white tracking-wide uppercase">Yield Analytics & Planning</h3>
          <p className="text-xs text-neutral-450 mt-0.5 font-semibold">Predict growth curves and breeding schedules.</p>
        </div>

        <div className="flex bg-[#111827]/80 p-1 rounded-full border border-white/5 text-xs font-bold shrink-0 self-start sm:self-center">
          <button
            onClick={() => setActiveSubTab('poultry')}
            className={`px-4.5 py-1.5 rounded-full transition-all cursor-pointer ${
              activeSubTab === 'poultry' ? 'bg-gradient-to-r from-emerald-505 to-green-500 text-slate-905 font-black' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Poultry Cobb 500
          </button>
          <button
            onClick={() => setActiveSubTab('rabbit')}
            className={`px-4.5 py-1.5 rounded-full transition-all cursor-pointer ${
              activeSubTab === 'rabbit' ? 'bg-gradient-to-r from-emerald-505 to-green-500 text-slate-905 font-black' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Rabbit Breeding
          </button>
        </div>
      </div>

      {activeSubTab === 'poultry' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Controls & Graph */}
          <div className="lg:col-span-7 space-y-4">
            <div className="premium-card p-5 space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1 text-emerald-450" /> Growth Weight Curve (42 Days)
                </h4>
                <div className="flex items-center space-x-4 text-[10px] text-neutral-455 font-bold">
                  <div className="flex items-center space-x-1">
                    <span>Batch:</span>
                    <select
                      value={selectedPoultryId}
                      onChange={(e) => setSelectedPoultryId(e.target.value)}
                      className="bg-black border border-white/5 focus:border-emerald-500 text-white rounded px-2 py-0.5 outline-none font-bold text-[10px]"
                    >
                      {poultryListings.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Settings className="w-3.5 h-3.5" />
                    <span>Target FCR:</span>
                    <input
                      type="number"
                      step="0.05"
                      min="1.2"
                      max="2.2"
                      value={fcrConstant}
                      onChange={(e) => setFcrConstant(parseFloat(e.target.value) || 1.6)}
                      className="w-12 bg-black border border-white/5 focus:border-emerald-500 text-white rounded text-center py-0.5 outline-none font-bold font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Custom SVG Line Chart */}
              <div className="w-full bg-[#030712]/50 border border-white/5 rounded-2xl p-4 flex items-center justify-center relative overflow-hidden shadow-inner">
                <svg className="w-full h-full max-w-[520px]" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
                  {/* Grid Lines */}
                  {[0.25, 0.5, 0.75].map((ratio) => (
                    <line
                      key={ratio}
                      x1={chartPadding}
                      y1={chartPadding + ratio * (chartHeight - 2 * chartPadding)}
                      x2={chartWidth - chartPadding}
                      y2={chartPadding + ratio * (chartHeight - 2 * chartPadding)}
                      className="stroke-white/5"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  ))}
                  
                  {/* Y Axis Guide weights */}
                  <text x={chartPadding - 5} y={chartPadding + 5} className="fill-neutral-500 text-[8px] font-mono text-right" textAnchor="end">
                    {(maxWeight / 1000).toFixed(1)}kg
                  </text>
                  <text x={chartPadding - 5} y={chartHeight / 2 + 3} className="fill-neutral-500 text-[8px] font-mono text-right" textAnchor="end">
                    {(maxWeight / 2000).toFixed(1)}kg
                  </text>
                  <text x={chartPadding - 5} y={chartHeight - chartPadding} className="fill-neutral-500 text-[8px] font-mono text-right" textAnchor="end">
                    40g
                  </text>

                  {/* X Axis Guide days */}
                  <text x={chartPadding} y={chartHeight - chartPadding + 14} className="fill-neutral-500 text-[8px] font-mono text-center">Day 0</text>
                  <text x={chartWidth / 2} y={chartHeight - chartPadding + 14} className="fill-neutral-500 text-[8px] font-mono text-center">Day 21</text>
                  <text x={chartWidth - chartPadding} y={chartHeight - chartPadding + 14} className="fill-neutral-500 text-[8px] font-mono text-center">Day 42</text>

                  {/* Weight curve Line */}
                  <polyline
                    fill="none"
                    stroke="url(#emerald-gradient)"
                    strokeWidth="3.5"
                    points={pointsString}
                    className="shadow-lg drop-shadow-[0_4px_10px_rgba(16,185,129,0.3)]"
                  />

                  {/* Actual Weight curve Line */}
                  {actualPoints.length > 0 && (
                    <polyline
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                      points={actualPoints.map(p => `${p.x},${p.y}`).join(' ')}
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Actual Weight dots */}
                  {actualPoints.map((pt, idx) => (
                    <g key={`actual-${idx}`} className="group cursor-pointer">
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="5"
                        className="fill-amber-500 stroke-[#030712] stroke-2 hover:fill-white"
                      />
                      <title>{`Actual Week ${idx} (Day ${pt.day}): ${pt.weight}g`}</title>
                    </g>
                  ))}

                  {/* Definitions for gradient */}
                  <defs>
                    <linearGradient id="emerald-gradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#059669" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  {/* Data Points */}
                  {growthCurve.filter((_, i) => i % 3 === 0).map((g) => {
                    const x = chartPadding + (g.day / maxDay) * (chartWidth - 2 * chartPadding);
                    const y = chartHeight - chartPadding - (g.expectedWeight / maxWeight) * (chartHeight - 2 * chartPadding);
                    return (
                      <g key={g.day} className="group cursor-pointer">
                        <circle
                          cx={x}
                          cy={y}
                          r="4"
                          className="fill-emerald-400 stroke-[#030712] stroke-2 hover:fill-white"
                        />
                        <title>{`Day ${g.day}: ${g.expectedWeight}g`}</title>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* Table Data */}
          <div className="lg:col-span-5">
            <div className="premium-card p-5 space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Cobb 500 Weight Table</h4>
              <div className="max-h-[220px] overflow-y-auto pr-1 border border-white/5 rounded-xl">
                <table className="w-full text-[10px] text-left">
                  <thead className="bg-[#111827] text-neutral-450 uppercase font-black tracking-wider text-[8px] sticky top-0 border-b border-white/5">
                    <tr>
                      <th className="p-2.5">Growth Day</th>
                      <th className="p-2.5">Weight (g)</th>
                      <th className="p-2.5">Cum. Feed (kg)</th>
                      <th className="p-2.5 text-right">FCR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-semibold text-neutral-300">
                    {growthCurve.map((g) => (
                      <tr key={g.day} className="hover:bg-white/2.5">
                        <td className="p-2.5">Day {g.day}</td>
                        <td className="p-2.5 text-white font-extrabold">{g.expectedWeight.toLocaleString()}g</td>
                        <td className="p-2.5">{g.expectedFeedConsumed} kg</td>
                        <td className="p-2.5 text-right text-emerald-400 font-bold">{g.fcr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      )}

      {activeSubTab === 'rabbit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-in fade-in duration-200">
          
          {/* Inputs */}
          <div className="lg:col-span-4 space-y-4">
            <div className="premium-card p-5 space-y-4">
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Doe Mating Input</h4>
              
              <div className="space-y-3.5 text-xs font-bold text-neutral-400">
                <div className="space-y-1.5">
                  <label className="block pl-1">Rabbit Listing Project:</label>
                  <select
                    value={selectedRabbitId}
                    onChange={(e) => {
                      const id = e.target.value;
                      setSelectedRabbitId(id);
                      const l = rabbitListings.find(rl => rl.id === id);
                      if (l) {
                        setDoeName(l.title);
                        if (l.ready_date) {
                          const readyTimestamp = new Date(l.ready_date).getTime();
                          const breedingTimestamp = readyTimestamp - 73 * 24 * 60 * 60 * 1000;
                          setBreedingDateStr(new Date(breedingTimestamp).toISOString().split('T')[0]);
                        }
                      }
                    }}
                    className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white bg-black border border-white/5 outline-none font-semibold"
                  >
                    <option value="">-- Select Active Rabbit Project --</option>
                    {rabbitListings.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title} ({l.ready_date ? `Ready: ${l.ready_date}` : 'No Ready Date'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block pl-1">Doe Identifier:</label>
                  <input
                    type="text"
                    value={doeName}
                    onChange={(e) => setDoeName(e.target.value)}
                    className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block pl-1">Mating / Mated Date:</label>
                  <input
                    type="date"
                    value={breedingDateStr}
                    onChange={(e) => setBreedingDateStr(e.target.value)}
                    className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div className="bg-[#030712]/40 rounded-xl p-3 border border-white/5 text-[10px] text-neutral-400 leading-normal font-semibold">
                Gestating does require nesting boxes installed 3 days prior to kindling. High protein feeds should be fed from kindling onwards.
              </div>
            </div>
          </div>

          {/* Timeline stepper */}
          <div className="lg:col-span-8">
            <div className="premium-card p-5 space-y-5">
              <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center">
                <Calendar className="w-4 h-4 mr-1 text-emerald-450" /> Mating Gestation Planner for: <strong className="text-emerald-400 ml-1 font-extrabold">{doeName}</strong>
              </h4>

              {/* Stepper timeline */}
              <div className="relative border-l border-white/10 pl-6 ml-3 space-y-5 py-1">
                
                {/* Step 1 */}
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full bg-emerald-500 border border-slate-950 flex items-center justify-center" />
                  <div className="text-[10px] text-neutral-450 uppercase font-black tracking-wider">Step 1: Mated / Breeding Confirmed</div>
                  <h5 className="font-extrabold text-xs text-white mt-0.5">{new Date(schedule.breedingDate).toLocaleDateString()}</h5>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center" />
                  <div className="text-[10px] text-neutral-450 uppercase font-black tracking-wider">Step 2: Pregnancy Palpation check</div>
                  <h5 className="font-extrabold text-xs text-white mt-0.5">{new Date(schedule.palpationDate).toLocaleDateString()}</h5>
                  <p className="text-[10px] text-neutral-450 leading-relaxed font-semibold">Palpate the lower abdomen to verify gestation status.</p>
                </div>

                {/* Step 3 */}
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center" />
                  <div className="text-[10px] text-neutral-450 uppercase font-black tracking-wider">Step 3: Nest Box Installation</div>
                  <h5 className="font-extrabold text-xs text-white mt-0.5">{new Date(schedule.nestBoxDate).toLocaleDateString()}</h5>
                  <p className="text-[10px] text-neutral-450 leading-relaxed font-semibold">Place sanitized nest box with dry wood shavings inside cage.</p>
                </div>

                {/* Step 4 */}
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full bg-emerald-450 border border-slate-950 flex items-center justify-center animate-pulse" />
                  <div className="text-[10px] text-neutral-450 uppercase font-black tracking-wider">Step 4: Expected Kindling (Birth Date)</div>
                  <h5 className="font-extrabold text-xs text-white mt-0.5">{new Date(schedule.kindlingDate).toLocaleDateString()}</h5>
                  <p className="text-[10px] text-neutral-450 leading-relaxed font-semibold">Expect birth. Ensure absolute quiet and check kits count.</p>
                </div>

                {/* Step 5 */}
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center" />
                  <div className="text-[10px] text-neutral-450 uppercase font-black tracking-wider">Step 5: Weaning Litter kits</div>
                  <h5 className="font-extrabold text-xs text-white mt-0.5">{new Date(schedule.weaningDate).toLocaleDateString()}</h5>
                  <p className="text-[10px] text-neutral-450 leading-relaxed font-semibold">Separate kits from doe. Switch young to high-protein feeds.</p>
                </div>

                {/* Step 6 */}
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center" />
                  <div className="text-[10px] text-neutral-450 uppercase font-black tracking-wider">Step 6: Market Ready weights</div>
                  <h5 className="font-extrabold text-xs text-white mt-0.5">{new Date(schedule.marketingDate).toLocaleDateString()}</h5>
                  <p className="text-[10px] text-neutral-450 leading-relaxed font-semibold">Average Flemish Giant reaches ~3.2kg market weight ready for listings.</p>
                </div>

              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
