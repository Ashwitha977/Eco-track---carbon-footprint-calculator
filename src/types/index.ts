export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: number;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  month: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: number;
}

export interface CalculatorFormData {
  // Transportation
  transportType: string;
  weeklyDistance: number;
  fuelType: string;
  vehicleMileage: number;
  // Electricity
  monthlyKwh: number;
  renewablePercent: number;
  householdMembers: number;
  // Food
  dietType: string;
  meatFrequency: string;
  dairyConsumption: string;
  foodWaste: string;
  // Water
  dailyWaterUsage: number;
  showerDuration: number;
  waterSavingHabits: string;
  // Waste
  recyclingHabits: string;
  plasticUsage: string;
  weeklyGarbage: number;
  // Shopping
  onlinePurchases: number;
  clothingPurchases: number;
  electronicsPurchases: number;
}

export interface CarbonResult {
  totalCarbon: number;
  transportation: number;
  electricity: number;
  food: number;
  water: number;
  waste: number;
  shopping: number;
  score: number;
  status: "Low" | "Moderate" | "High";
}

export interface SavedReport {
  id: string;
  date: string;
  result: CarbonResult;
  formData: CalculatorFormData;
}

export interface EcoTip {
  id: string;
  title: string;
  description: string;
  category:
    | "Transport"
    | "Energy"
    | "Food"
    | "Water"
    | "Waste"
    | "Shopping"
    | "Lifestyle";
  difficulty: "Easy" | "Medium" | "Hard";
  impactKg: number;
  annualSavings: number;
  priority: "High" | "Medium" | "Low";
  icon: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  joinDate: string;
  streak: number;
  badges: Badge[];
  goals: Goal[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
}

export interface MonthlyData {
  month: string;
  total: number;
  transportation: number;
  electricity: number;
  food: number;
  water: number;
  waste: number;
  shopping: number;
}
