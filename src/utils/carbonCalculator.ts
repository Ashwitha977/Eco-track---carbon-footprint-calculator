import { CalculatorFormData, CarbonResult, SavedReport } from '@/types';

export function calculateCarbonFootprint(data: CalculatorFormData): CarbonResult {
  // Transportation (kg CO2e/month)
  let transportEmission = 0;
  const weeklyKm = data.weeklyDistance || 0;
  const monthlyKm = weeklyKm * 4.33;
  const emissionFactors: Record<string, number> = {
    petrol_car: 0.21,
    diesel_car: 0.17,
    electric_car: 0.05,
    hybrid_car: 0.10,
    motorcycle: 0.11,
    public_bus: 0.089,
    train: 0.041,
    none: 0,
  };
  const transportFactor = emissionFactors[data.transportType] || 0.21;
  const mileageFactor = data.vehicleMileage > 0 ? Math.max(0.5, 8 / data.vehicleMileage) : 1;
  transportEmission = monthlyKm * transportFactor * (data.transportType === 'petrol_car' || data.transportType === 'diesel_car' ? mileageFactor : 1);

  // Electricity (kg CO2e/month)
  const kwhEmissionFactor = 0.45; // global average kg CO2e/kWh
  const renewableReduction = 1 - (data.renewablePercent || 0) / 100;
  const electricityEmission = (data.monthlyKwh || 0) * kwhEmissionFactor * renewableReduction / Math.max(1, data.householdMembers || 1);

  // Food (kg CO2e/month)
  const dietFactors: Record<string, number> = {
    vegan: 55,
    vegetarian: 80,
    pescatarian: 95,
    flexitarian: 115,
    omnivore: 155,
    heavy_meat: 200,
  };
  const meatFreqFactors: Record<string, number> = {
    none: 0,
    once_week: 15,
    few_times_week: 30,
    daily: 55,
    multiple_daily: 80,
  };
  const dairyFactors: Record<string, number> = {
    none: 0,
    low: 10,
    moderate: 25,
    high: 45,
  };
  const wasteFactors: Record<string, number> = {
    none: 0,
    low: 5,
    moderate: 15,
    high: 28,
  };
  const foodEmission =
    (dietFactors[data.dietType] || 155) +
    (meatFreqFactors[data.meatFrequency] || 30) +
    (dairyFactors[data.dairyConsumption] || 25) +
    (wasteFactors[data.foodWaste] || 15);

  // Water (kg CO2e/month)
  const dailyLiters = data.dailyWaterUsage || 150;
  const showerMin = data.showerDuration || 8;
  const waterSavingFactor: Record<string, number> = { none: 1.0, some: 0.8, good: 0.6, excellent: 0.4 };
  const waterBase = (dailyLiters * 30 * 0.00035) + (showerMin * 30 * 0.0007);
  const waterEmission = waterBase * (waterSavingFactor[data.waterSavingHabits] || 1.0);

  // Waste (kg CO2e/month)
  const recyclingFactors: Record<string, number> = { none: 1.0, some: 0.7, good: 0.45, excellent: 0.2 };
  const plasticFactors: Record<string, number> = { low: 2, moderate: 8, high: 18, very_high: 30 };
  const weeklyGarbageKg = data.weeklyGarbage || 10;
  const wasteEmission =
    (weeklyGarbageKg * 4.33 * 0.5 * (recyclingFactors[data.recyclingHabits] || 0.7)) +
    (plasticFactors[data.plasticUsage] || 8);

  // Shopping (kg CO2e/month)
  const onlineEmission = (data.onlinePurchases || 0) * 3.5;
  const clothingEmission = (data.clothingPurchases || 0) * 12;
  const electronicsEmission = (data.electronicsPurchases || 0) * 40;
  const shoppingEmission = onlineEmission + clothingEmission + electronicsEmission;

  const totalCarbon = Math.round(
    transportEmission + electricityEmission + foodEmission + waterEmission + wasteEmission + shoppingEmission
  );

  // Eco score (0-100, lower carbon = higher score)
  const maxCarbon = 800;
  const score = Math.max(0, Math.min(100, Math.round(100 - (totalCarbon / maxCarbon) * 100)));

  const status: 'Low' | 'Moderate' | 'High' =
    totalCarbon <= 150 ? 'Low' : totalCarbon <= 350 ? 'Moderate' : 'High';

  return {
    totalCarbon,
    transportation: Math.round(transportEmission),
    electricity: Math.round(electricityEmission),
    food: Math.round(foodEmission),
    water: Math.round(waterEmission),
    waste: Math.round(wasteEmission),
    shopping: Math.round(shoppingEmission),
    score,
    status,
  };
}

const STORAGE_KEY = 'ecotrack_reports';
const FORM_KEY = 'ecotrack_form_progress';

export function saveReport(result: CarbonResult, formData: CalculatorFormData): string {
  const reports = getSavedReports();
  const id = `report_${Date.now()}`;
  const newReport: SavedReport = {
    id,
    date: new Date().toISOString(),
    result,
    formData,
  };
  reports.unshift(newReport);
  // Keep only last 12 reports
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports.slice(0, 12)));
  return id;
}

export function getSavedReports(): SavedReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getLatestReport(): SavedReport | null {
  const reports = getSavedReports();
  return reports.length > 0 ? reports[0] : null;
}

export function saveFormProgress(data: Partial<CalculatorFormData>): void {
  localStorage.setItem(FORM_KEY, JSON.stringify(data));
}

export function loadFormProgress(): Partial<CalculatorFormData> | null {
  try {
    const raw = localStorage.getItem(FORM_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearFormProgress(): void {
  localStorage.removeItem(FORM_KEY);
}

export function generateMonthlyTrend(latestTotal: number) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  const data = [];
  for (let i = 5; i >= 0; i--) {
    const monthIndex = (now.getMonth() - i + 12) % 12;
    const variance = 0.85 + Math.random() * 0.3;
    const total = Math.round(latestTotal * variance);
    data.push({
      month: months[monthIndex],
      total,
      transportation: Math.round(total * 0.44),
      electricity: Math.round(total * 0.28),
      food: Math.round(total * 0.17),
      water: Math.round(total * 0.04),
      waste: Math.round(total * 0.04),
      shopping: Math.round(total * 0.03),
    });
  }
  return data;
}

export function getNationalAverage() {
  return 833; // kg CO2e/month (average global)
}

export function getTreesNeeded(carbonKg: number): number {
  // One tree absorbs ~21 kg CO2/month
  return Math.ceil(carbonKg / 21);
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'Low': return 'text-green-600 bg-green-50 border-green-200';
    case 'Moderate': return 'text-amber-600 bg-amber-50 border-amber-200';
    case 'High': return 'text-red-600 bg-red-50 border-red-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}
