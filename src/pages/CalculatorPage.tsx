import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Car, Zap, Utensils, Droplets, Recycle, ShoppingBag,
  ArrowLeft, ArrowRight, Save, CheckCircle, Info,
  Leaf,
} from 'lucide-react';
import { CalculatorFormData } from '@/types';
import { calculateCarbonFootprint, saveReport, saveFormProgress, loadFormProgress, clearFormProgress } from '@/utils/carbonCalculator';
import { cn } from '@/lib/utils';

const schema = z.object({
  transportType: z.string().min(1, 'Select a transport type'),
  weeklyDistance: z.coerce.number().min(0).max(10000),
  fuelType: z.string(),
  vehicleMileage: z.coerce.number().min(0).max(100),
  monthlyKwh: z.coerce.number().min(0).max(10000),
  renewablePercent: z.coerce.number().min(0).max(100),
  householdMembers: z.coerce.number().min(1).max(20),
  dietType: z.string().min(1, 'Select a diet type'),
  meatFrequency: z.string().min(1, 'Select frequency'),
  dairyConsumption: z.string().min(1, 'Select dairy level'),
  foodWaste: z.string().min(1, 'Select waste level'),
  dailyWaterUsage: z.coerce.number().min(0).max(2000),
  showerDuration: z.coerce.number().min(0).max(60),
  waterSavingHabits: z.string(),
  recyclingHabits: z.string(),
  plasticUsage: z.string(),
  weeklyGarbage: z.coerce.number().min(0).max(200),
  onlinePurchases: z.coerce.number().min(0).max(100),
  clothingPurchases: z.coerce.number().min(0).max(100),
  electronicsPurchases: z.coerce.number().min(0).max(50),
});

const steps = [
  { id: 'transportation', label: 'Transportation', icon: Car },
  { id: 'electricity', label: 'Electricity', icon: Zap },
  { id: 'food', label: 'Food', icon: Utensils },
  { id: 'water', label: 'Water', icon: Droplets },
  { id: 'waste', label: 'Waste', icon: Recycle },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
];

function FormField({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[#404943]">{label}</label>
      {children}
      {hint && <p className="text-xs text-[#707973]">{hint}</p>}
    </div>
  );
}

function SelectField({ id, options, register, error }: { id: string; options: { value: string; label: string }[]; register: any; error?: string }) {
  return (
    <>
      <select
        id={id}
        {...register(id)}
        className={cn(
          'w-full h-12 bg-[#f3f4f5] border border-transparent rounded-xl px-4 text-sm text-[#191c1d] focus:ring-2 focus:ring-[#0f5238]/20 focus:border-[#0f5238]/40 transition-all appearance-none cursor-pointer',
          error && 'border-red-400 bg-red-50'
        )}
      >
        {options.map(({ value, label }) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </>
  );
}

function NumberField({ id, placeholder, suffix, register, error }: { id: string; placeholder: string; suffix?: string; register: any; error?: string }) {
  return (
    <>
      <div className="relative">
        <input
          id={id}
          type="number"
          {...register(id)}
          placeholder={placeholder}
          className={cn(
            'w-full h-12 bg-[#f3f4f5] border border-transparent rounded-xl px-4 text-sm text-[#191c1d] focus:ring-2 focus:ring-[#0f5238]/20 focus:border-[#0f5238]/40 transition-all',
            suffix && 'pr-16',
            error && 'border-red-400 bg-red-50'
          )}
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-[#707973]">{suffix}</span>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </>
  );
}

const insightsByStep: Record<string, string[]> = {
  transportation: [
    'Transportation accounts for ~27% of a household\'s annual emissions.',
    'Electric vehicles can reduce operational carbon footprint by up to 70%.',
    'Public transit is 10x more carbon-efficient than solo driving.',
  ],
  electricity: [
    'The average US household uses ~900 kWh per month.',
    'Renewable energy can eliminate up to 95% of electricity emissions.',
    'LED lighting uses 75% less energy than incandescent bulbs.',
  ],
  food: [
    'Food production accounts for ~26% of global greenhouse gas emissions.',
    'Plant-based diets have up to 73% lower carbon footprint.',
    'Reducing meat by 50% can save ~1.4 tons CO₂e per year.',
  ],
  water: [
    'Heating water accounts for ~18% of home energy use.',
    'A 5-minute shower uses 35-70 liters of water.',
    'Low-flow fixtures can reduce water use by up to 60%.',
  ],
  waste: [
    'Landfills produce ~14% of US methane emissions.',
    'Recycling one ton of paper saves 17 trees.',
    'Composting can divert 30% of household waste from landfills.',
  ],
  shopping: [
    'Online shopping packaging generates significant cardboard waste.',
    'The fashion industry produces 10% of global carbon emissions.',
    'Consumer electronics require rare earth mining with high emissions.',
  ],
};

export default function CalculatorPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<CalculatorFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      transportType: 'petrol_car',
      weeklyDistance: 150,
      fuelType: 'regular',
      vehicleMileage: 8,
      monthlyKwh: 350,
      renewablePercent: 10,
      householdMembers: 2,
      dietType: 'omnivore',
      meatFrequency: 'few_times_week',
      dairyConsumption: 'moderate',
      foodWaste: 'moderate',
      dailyWaterUsage: 150,
      showerDuration: 8,
      waterSavingHabits: 'some',
      recyclingHabits: 'good',
      plasticUsage: 'moderate',
      weeklyGarbage: 8,
      onlinePurchases: 4,
      clothingPurchases: 2,
      electronicsPurchases: 0,
    },
  });

  // Load saved progress
  useEffect(() => {
    const saved = loadFormProgress();
    if (saved) {
      Object.entries(saved).forEach(([key, value]) => {
        setValue(key as keyof CalculatorFormData, value as any);
      });
    }
  }, []);

  const handleSaveProgress = () => {
    saveFormProgress(getValues());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleNext = async () => {
    const fieldsMap: Record<number, (keyof CalculatorFormData)[]> = {
      0: ['transportType', 'weeklyDistance', 'fuelType', 'vehicleMileage'],
      1: ['monthlyKwh', 'renewablePercent', 'householdMembers'],
      2: ['dietType', 'meatFrequency', 'dairyConsumption', 'foodWaste'],
      3: ['dailyWaterUsage', 'showerDuration', 'waterSavingHabits'],
      4: ['recyclingHabits', 'plasticUsage', 'weeklyGarbage'],
      5: ['onlinePurchases', 'clothingPurchases', 'electronicsPurchases'],
    };
    const valid = await trigger(fieldsMap[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const onSubmit = async (data: CalculatorFormData) => {
    setIsCalculating(true);
    await new Promise((r) => setTimeout(r, 1800)); // simulate calculation
    const result = calculateCarbonFootprint(data);
    const id = saveReport(result, data);
    clearFormProgress();
    navigate('/dashboard', { state: { result, reportId: id } });
  };

  const stepId = steps[currentStep].id;
  const insights = insightsByStep[stepId] || [];

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-20 pb-16 px-4 md:px-8">
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-[#92f7c3]/12 blur-[100px] rounded-full pointer-events-none" />
      <div className="max-w-3xl mx-auto mt-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-[#0f5238] mb-3">Carbon Footprint Calculator</h1>
          <p className="text-[#404943] text-lg max-w-xl mx-auto">
            Understand your impact. Our data-driven methodology provides precise insights into your environmental stewardship.
          </p>
        </div>

        {/* Progress Stepper */}
        <div className="mb-10">
          {/* Mobile: text */}
          <div className="flex justify-between mb-2 px-1">
            <span className="text-xs font-bold text-[#0f5238] uppercase tracking-wider">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-xs text-[#707973] uppercase tracking-wider">{steps[currentStep].label}</span>
          </div>
          <div className="h-3 bg-[#edeeef] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0f5238] rounded-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          {/* Desktop step labels */}
          <div className="hidden md:flex justify-between mt-2">
            {steps.map(({ label, icon: Icon }, i) => (
              <button
                key={i}
                onClick={() => i < currentStep && setCurrentStep(i)}
                className={cn(
                  'flex flex-col items-center text-xs transition-colors',
                  i === currentStep ? 'text-[#0f5238] font-bold' :
                  i < currentStep ? 'text-[#00734d] cursor-pointer hover:text-[#0f5238]' :
                  'text-[#707973]/50'
                )}
              >
                <div className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center mb-1 transition-colors',
                  i < currentStep ? 'bg-[#92f7c3]' : i === currentStep ? 'bg-[#0f5238]' : 'bg-[#edeeef]'
                )}>
                  {i < currentStep ? (
                    <CheckCircle className="w-4 h-4 text-[#00734d]" />
                  ) : (
                    <Icon className={cn('w-3 h-3', i === currentStep ? 'text-white' : 'text-[#707973]')} />
                  )}
                </div>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Main form card */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="glass-card rounded-3xl p-6 md:p-10 mb-6">
            {/* Step header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-[#92f7c3] flex items-center justify-center">
                {(() => {
                  const Icon = steps[currentStep].icon;
                  return <Icon className="w-6 h-6 text-[#00734d]" />;
                })()}
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#191c1d]">{steps[currentStep].label}</h2>
                <p className="text-sm text-[#707973]">Step {currentStep + 1} of {steps.length}</p>
              </div>
            </div>

            {/* Step 1: Transportation */}
            {currentStep === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField label="Primary Vehicle Type">
                  <SelectField
                    id="transportType"
                    register={register}
                    error={errors.transportType?.message}
                    options={[
                      { value: 'petrol_car', label: 'Petrol Car' },
                      { value: 'diesel_car', label: 'Diesel Car' },
                      { value: 'electric_car', label: 'Electric Car (EV)' },
                      { value: 'hybrid_car', label: 'Hybrid Car' },
                      { value: 'motorcycle', label: 'Motorcycle' },
                      { value: 'public_bus', label: 'Public Bus' },
                      { value: 'train', label: 'Train / Metro' },
                      { value: 'none', label: 'Walking / Cycling only' },
                    ]}
                  />
                </FormField>
                <FormField label="Distance Traveled per Week" hint="Average weekly commute distance">
                  <NumberField id="weeklyDistance" placeholder="e.g. 150" suffix="KM" register={register} error={errors.weeklyDistance?.message} />
                </FormField>
                <FormField label="Fuel Grade">
                  <SelectField
                    id="fuelType"
                    register={register}
                    options={[
                      { value: 'regular', label: 'Regular Unleaded / Standard' },
                      { value: 'premium', label: 'Premium / High Performance' },
                      { value: 'biodiesel', label: 'Biodiesel Mix' },
                      { value: 'none', label: 'Not Applicable (EV/Public)' },
                    ]}
                  />
                </FormField>
                <FormField label="Vehicle Fuel Efficiency" hint="Liters per 100km (lower = better)">
                  <NumberField id="vehicleMileage" placeholder="e.g. 8" suffix="L/100km" register={register} error={errors.vehicleMileage?.message} />
                </FormField>
              </div>
            )}

            {/* Step 2: Electricity */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField label="Monthly Electricity Usage" hint="Check your electricity bill">
                  <NumberField id="monthlyKwh" placeholder="e.g. 350" suffix="kWh" register={register} error={errors.monthlyKwh?.message} />
                </FormField>
                <FormField label="Renewable Energy Share" hint="% from solar, wind, or green tariff">
                  <NumberField id="renewablePercent" placeholder="e.g. 20" suffix="%" register={register} error={errors.renewablePercent?.message} />
                </FormField>
                <FormField label="Household Members" hint="Number of people sharing the bill">
                  <NumberField id="householdMembers" placeholder="e.g. 2" register={register} error={errors.householdMembers?.message} />
                </FormField>
              </div>
            )}

            {/* Step 3: Food */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField label="Diet Type">
                  <SelectField
                    id="dietType"
                    register={register}
                    error={errors.dietType?.message}
                    options={[
                      { value: 'vegan', label: 'Vegan' },
                      { value: 'vegetarian', label: 'Vegetarian' },
                      { value: 'pescatarian', label: 'Pescatarian' },
                      { value: 'flexitarian', label: 'Flexitarian' },
                      { value: 'omnivore', label: 'Omnivore (balanced)' },
                      { value: 'heavy_meat', label: 'Heavy Meat Eater' },
                    ]}
                  />
                </FormField>
                <FormField label="Meat Consumption Frequency">
                  <SelectField
                    id="meatFrequency"
                    register={register}
                    error={errors.meatFrequency?.message}
                    options={[
                      { value: 'none', label: 'Never' },
                      { value: 'once_week', label: 'Once a week' },
                      { value: 'few_times_week', label: 'A few times a week' },
                      { value: 'daily', label: 'Daily' },
                      { value: 'multiple_daily', label: 'Multiple times a day' },
                    ]}
                  />
                </FormField>
                <FormField label="Dairy Consumption Level">
                  <SelectField
                    id="dairyConsumption"
                    register={register}
                    error={errors.dairyConsumption?.message}
                    options={[
                      { value: 'none', label: 'None (dairy-free)' },
                      { value: 'low', label: 'Low' },
                      { value: 'moderate', label: 'Moderate' },
                      { value: 'high', label: 'High' },
                    ]}
                  />
                </FormField>
                <FormField label="Food Waste Level">
                  <SelectField
                    id="foodWaste"
                    register={register}
                    error={errors.foodWaste?.message}
                    options={[
                      { value: 'none', label: 'None (zero waste)' },
                      { value: 'low', label: 'Low (compost/plan meals)' },
                      { value: 'moderate', label: 'Moderate (average)' },
                      { value: 'high', label: 'High (frequent waste)' },
                    ]}
                  />
                </FormField>
              </div>
            )}

            {/* Step 4: Water */}
            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField label="Daily Water Usage" hint="Average liters used per day">
                  <NumberField id="dailyWaterUsage" placeholder="e.g. 150" suffix="L/day" register={register} error={errors.dailyWaterUsage?.message} />
                </FormField>
                <FormField label="Average Shower Duration" hint="Minutes per shower">
                  <NumberField id="showerDuration" placeholder="e.g. 8" suffix="min" register={register} error={errors.showerDuration?.message} />
                </FormField>
                <FormField label="Water Saving Habits" hint="How actively do you save water?">
                  <SelectField
                    id="waterSavingHabits"
                    register={register}
                    options={[
                      { value: 'none', label: 'None – no conscious effort' },
                      { value: 'some', label: 'Some – turn off taps, etc.' },
                      { value: 'good', label: 'Good – low-flow fixtures' },
                      { value: 'excellent', label: 'Excellent – rainwater harvesting' },
                    ]}
                  />
                </FormField>
              </div>
            )}

            {/* Step 5: Waste */}
            {currentStep === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField label="Recycling Habits">
                  <SelectField
                    id="recyclingHabits"
                    register={register}
                    options={[
                      { value: 'none', label: 'None – no recycling' },
                      { value: 'some', label: 'Some – paper & cardboard' },
                      { value: 'good', label: 'Good – glass, metal, paper' },
                      { value: 'excellent', label: 'Excellent – full sorting + compost' },
                    ]}
                  />
                </FormField>
                <FormField label="Single-Use Plastic Usage">
                  <SelectField
                    id="plasticUsage"
                    register={register}
                    options={[
                      { value: 'low', label: 'Low – reusable bags & bottles' },
                      { value: 'moderate', label: 'Moderate – occasional plastics' },
                      { value: 'high', label: 'High – frequent use' },
                      { value: 'very_high', label: 'Very High – daily disposables' },
                    ]}
                  />
                </FormField>
                <FormField label="Weekly Garbage Output" hint="Bags of non-recycled waste per week">
                  <NumberField id="weeklyGarbage" placeholder="e.g. 8" suffix="kg" register={register} error={errors.weeklyGarbage?.message} />
                </FormField>
              </div>
            )}

            {/* Step 6: Shopping */}
            {currentStep === 5 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField label="Online Purchases per Month" hint="Number of packages delivered">
                  <NumberField id="onlinePurchases" placeholder="e.g. 4" suffix="pkgs" register={register} error={errors.onlinePurchases?.message} />
                </FormField>
                <FormField label="New Clothing Items per Month" hint="New garments purchased">
                  <NumberField id="clothingPurchases" placeholder="e.g. 2" suffix="items" register={register} error={errors.clothingPurchases?.message} />
                </FormField>
                <FormField label="Electronics Purchases per Year" hint="New devices bought annually">
                  <NumberField id="electronicsPurchases" placeholder="e.g. 1" suffix="devices" register={register} error={errors.electronicsPurchases?.message} />
                </FormField>
              </div>
            )}

            {/* Navigation */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 mt-8 border-t border-[#edeeef]">
              <button
                type="button"
                onClick={() => setCurrentStep((s) => Math.max(s - 1, 0))}
                disabled={currentStep === 0}
                className="flex items-center gap-2 text-[#404943] hover:text-[#0f5238] transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-sm font-medium order-2 md:order-1"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto order-1 md:order-2">
                <button
                  type="button"
                  onClick={handleSaveProgress}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#0f5238]/30 text-[#0f5238] text-sm font-medium hover:bg-[#f3f4f5] transition-all"
                >
                  {saved ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Save className="w-4 h-4" />}
                  {saved ? 'Saved!' : 'Save Progress'}
                </button>

                {currentStep < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center justify-center gap-2 bg-[#0f5238] text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-[#0d4530] hover:shadow-lg hover:shadow-[#0f5238]/20 transition-all active:scale-95"
                  >
                    Next Step
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isCalculating}
                    className="flex items-center justify-center gap-2 bg-[#0f5238] text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-[#0d4530] hover:shadow-lg hover:shadow-[#0f5238]/20 transition-all active:scale-95 disabled:opacity-70"
                  >
                    {isCalculating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Calculating...
                      </>
                    ) : (
                      <>
                        <Leaf className="w-4 h-4" />
                        Calculate Carbon Footprint
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </form>

        {/* Insight cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map((insight, i) => (
            <div key={i} className="glass-card p-4 rounded-2xl flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#b9ecee] flex items-center justify-center flex-shrink-0">
                <Info className="w-4 h-4 text-[#1c4f51]" />
              </div>
              <p className="text-xs text-[#404943] leading-relaxed">{insight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
