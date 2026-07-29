import React, { useState } from 'react';
import { Card } from '../../../core/design-system/atoms/Card';
import { Typography } from '../../../core/design-system/atoms/Typography';
import { Input } from '../../../core/design-system/atoms/Input';
import { Button } from '../../../core/design-system/atoms/Button';
import { FileText, Building, Users, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../store/useAppStore';

export const RFQBuilder: React.FC = () => {
  const navigate = useNavigate();
  const addRFQ = useAppStore((state) => state.addRFQ);
  const addNotification = useAppStore((state) => state.addNotification);
  const setCrossTabContext = useAppStore((state) => state.setCrossTabContext);

  const [step, setStep] = useState(1);
  const [isPublishing, setIsPublishing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    cropType: '',
    quantity: '',
    deliveryDate: '',
    specifications: ''
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handlePublish = async () => {
    setIsPublishing(true);
    const rfqId = await addRFQ({
      buyer_id: useAppStore.getState().currentUserId || 'buyer-1',
      product: formData.cropType || formData.title || 'Organic Produce',
      quantity: parseInt(formData.quantity) || 100,
      unit: 'MT',
      frequency: 'weekly',
      max_price: 600,
      county: 'Nairobi',
      description: formData.specifications || formData.title,
      status: 'open'
    });

    addNotification(
      'B2B RFQ Published',
      `Your RFQ for ${formData.quantity || 100} MT of ${formData.cropType || 'Produce'} is live on the network.`,
      'b2b'
    );

    setCrossTabContext({ rfqId });
    setIsPublishing(false);
    navigate('/platform/b2b');
  };

  return (
    <Card padding="xl" className="max-w-4xl mx-auto agri-glass-card p-10 border-emerald-100/60 shadow-2xl">
      <div className="mb-10 text-center">
        <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-emerald-600" />
        </div>
        <Typography variant="h2" className="mb-2 text-slate-900">Request For Quote (RFQ)</Typography>
        <Typography variant="lead" className="text-slate-600">Create a bulk produce procurement request to broadcast to certified farmer cooperatives across Kenya.</Typography>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-200 rounded-full z-0" />
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-emerald-500 rounded-full z-0 transition-all duration-500" 
          style={{ width: `${((step - 1) / 3) * 100}%` }} 
        />
        
        {[1, 2, 3, 4].map(s => (
          <div key={s} className="relative z-10 flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg border-4 transition-colors duration-300 ${
              s < step ? 'bg-emerald-500 border-emerald-100 text-white' : 
              s === step ? 'bg-white border-emerald-500 text-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 
              'bg-slate-100 border-slate-200 text-slate-400'
            }`}>
              {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            <span className={`absolute top-12 whitespace-nowrap text-xs font-semibold ${s <= step ? 'text-slate-800' : 'text-slate-400'}`}>
              {s === 1 ? 'Basic Info' : s === 2 ? 'Requirements' : s === 3 ? 'Logistics' : 'Review'}
            </span>
          </div>
        ))}
      </div>

      {/* Forms */}
      <div className="min-h-[300px] mb-8">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <Typography variant="h4" className="text-slate-900">What are you sourcing?</Typography>
            <Input 
              label="RFQ Title" 
              placeholder="e.g., Q3 Organic Maize Procurement for Nairobi Millers" 
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              size="lg"
            />
            <Input 
              label="Crop Type" 
              placeholder="e.g., White Maize Grade 1 / Hass Avocados" 
              value={formData.cropType}
              onChange={e => setFormData({...formData, cropType: e.target.value})}
              size="lg"
            />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <Typography variant="h4" className="text-slate-900">Volume & Quality Requirements</Typography>
            <div className="grid grid-cols-2 gap-6">
              <Input 
                label="Target Quantity (Metric Tons)" 
                type="number"
                placeholder="e.g., 500" 
                value={formData.quantity}
                onChange={e => setFormData({...formData, quantity: e.target.value})}
                size="lg"
              />
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1 mb-1 block">Moisture Content Max (%)</label>
                <div className="h-14 bg-white/80 border border-emerald-100 rounded-xl px-5 flex items-center font-bold text-emerald-800">
                  <span>13.5%</span>
                </div>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 ml-1 mb-1 block">Detailed Specifications</label>
              <textarea 
                className="w-full h-32 fresh-input resize-none text-slate-800"
                placeholder="List any specific KEBS certifications required, packaging preferences..."
                value={formData.specifications}
                onChange={e => setFormData({...formData, specifications: e.target.value})}
              />
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <Typography variant="h4" className="text-slate-900">Logistics & Timeline</Typography>
            <Input 
              label="Expected Delivery Date" 
              type="date"
              value={formData.deliveryDate}
              onChange={e => setFormData({...formData, deliveryDate: e.target.value})}
              size="lg"
              leftIcon={<Calendar className="w-5 h-5" />}
            />
            
            <div className="p-4 rounded-xl border border-emerald-200/80 bg-emerald-50/50 flex gap-4 mt-8">
              <Building className="w-8 h-8 text-emerald-600 flex-shrink-0" />
              <div>
                <Typography variant="large" className="text-emerald-900 mb-1">Delivery to Verified Warehouse / Hub</Typography>
                <Typography variant="muted" className="text-sm text-slate-600">We will use M-PESA Payment Protection to hold funds safely until delivery is verified at your designated warehouse facility.</Typography>
              </div>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
            <div className="p-8 rounded-2xl bg-white/80 border border-emerald-100 text-center shadow-sm">
              <Users className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
              <Typography variant="h3" className="mb-2 text-slate-900">Ready to Broadcast</Typography>
              <Typography variant="muted" className="text-slate-600">Your RFQ will be instantly visible to over 4,500 certified farmer cooperatives in our network.</Typography>
              
              <div className="mt-8 grid grid-cols-2 gap-4 text-left">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-slate-500 text-xs uppercase font-bold block mb-1">Crop</span>
                  <span className="text-slate-800 font-bold">{formData.cropType || 'Not specified'}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-slate-500 text-xs uppercase font-bold block mb-1">Volume</span>
                  <span className="text-slate-800 font-bold">{formData.quantity ? `${formData.quantity} MT` : 'Not specified'}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-slate-100">
        <Button variant="ghost" onClick={prevStep} disabled={step === 1}>
          Back
        </Button>
        {step < 4 ? (
          <Button variant="primary" className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20 text-white" onClick={nextStep} rightIcon={<ArrowRight className="w-4 h-4" />}>
            Continue
          </Button>
        ) : (
          <Button 
            variant="primary" 
            size="lg" 
            className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20 px-8 text-white cursor-pointer"
            onClick={handlePublish}
            disabled={isPublishing}
          >
            {isPublishing ? 'Publishing RFQ...' : 'Publish RFQ to Network'}
          </Button>
        )}
      </div>
    </Card>
  );
};
