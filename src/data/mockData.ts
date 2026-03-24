export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "admin" | "trainer" | "member";
  avatar?: string;
  phone?: string;
  joinDate: string;
}

export interface Member extends User {
  role: "member";
  trainerId?: string;
  subscriptionId?: string;
  weight?: number;
  height?: number;
  goal?: string;
}

export interface Trainer extends User {
  role: "trainer";
  specialty: string;
  memberIds: string[];
}

export interface Subscription {
  id: string;
  memberId: string;
  plan: "monthly" | "quarterly" | "yearly";
  startDate: string;
  endDate: string;
  price: number;
  status: "active" | "expired" | "expiring";
}

export interface GymClass {
  id: string;
  name: string;
  trainer: string;
  schedule: string;
  time: string;
  maxParticipants: number;
  currentParticipants: string[];
  category: string;
  description: string;
}

export const users: User[] = [
  { id: "admin-1", name: "Alex Johnson", email: "admin@gym.com", password: "admin123", role: "admin", phone: "+1 555-0100", joinDate: "2023-01-15" },
  { id: "trainer-1", name: "Sarah Connor", email: "sarah@gym.com", password: "trainer123", role: "trainer", phone: "+1 555-0201", joinDate: "2023-03-10" },
  { id: "trainer-2", name: "Mike Ross", email: "mike@gym.com", password: "trainer123", role: "trainer", phone: "+1 555-0202", joinDate: "2023-05-20" },
  { id: "member-1", name: "John Doe", email: "john@gym.com", password: "member123", role: "member", phone: "+1 555-0301", joinDate: "2024-01-05" },
  { id: "member-2", name: "Jane Smith", email: "jane@gym.com", password: "member123", role: "member", phone: "+1 555-0302", joinDate: "2024-02-14" },
  { id: "member-3", name: "Bob Wilson", email: "bob@gym.com", password: "member123", role: "member", phone: "+1 555-0303", joinDate: "2024-03-01" },
  { id: "member-4", name: "Emily Davis", email: "emily@gym.com", password: "member123", role: "member", phone: "+1 555-0304", joinDate: "2024-04-12" },
  { id: "member-5", name: "Chris Brown", email: "chris@gym.com", password: "member123", role: "member", phone: "+1 555-0305", joinDate: "2024-05-20" },
  { id: "member-6", name: "Lisa Anderson", email: "lisa@gym.com", password: "member123", role: "member", phone: "+1 555-0306", joinDate: "2024-06-08" },
];

export const trainers: Trainer[] = [
  { ...users[1], role: "trainer", specialty: "Strength Training", memberIds: ["member-1", "member-2", "member-3"] },
  { ...users[2], role: "trainer", specialty: "Cardio & HIIT", memberIds: ["member-4", "member-5"] },
];

export const members: Member[] = [
  { ...users[3], role: "member", trainerId: "trainer-1", subscriptionId: "sub-1", weight: 80, height: 178, goal: "Build Muscle" },
  { ...users[4], role: "member", trainerId: "trainer-1", subscriptionId: "sub-2", weight: 62, height: 165, goal: "Lose Weight" },
  { ...users[5], role: "member", trainerId: "trainer-1", subscriptionId: "sub-3", weight: 95, height: 182, goal: "General Fitness" },
  { ...users[6], role: "member", trainerId: "trainer-2", subscriptionId: "sub-4", weight: 58, height: 160, goal: "Flexibility" },
  { ...users[7], role: "member", trainerId: "trainer-2", subscriptionId: "sub-5", weight: 75, height: 175, goal: "Build Muscle" },
  { ...users[8], role: "member", weight: 68, height: 170, goal: "Lose Weight" },
];

export const subscriptions: Subscription[] = [
  { id: "sub-1", memberId: "member-1", plan: "yearly", startDate: "2024-01-05", endDate: "2025-01-05", price: 599, status: "active" },
  { id: "sub-2", memberId: "member-2", plan: "quarterly", startDate: "2024-11-14", endDate: "2025-02-14", price: 179, status: "active" },
  { id: "sub-3", memberId: "member-3", plan: "monthly", startDate: "2025-03-01", endDate: "2025-04-01", price: 69, status: "expiring" },
  { id: "sub-4", memberId: "member-4", plan: "yearly", startDate: "2024-04-12", endDate: "2025-04-12", price: 599, status: "active" },
  { id: "sub-5", memberId: "member-5", plan: "monthly", startDate: "2025-02-20", endDate: "2025-03-20", price: 69, status: "expired" },
];

export const gymClasses: GymClass[] = [
  { id: "cls-1", name: "Power Yoga", trainer: "Sarah Connor", schedule: "Mon, Wed, Fri", time: "07:00 AM", maxParticipants: 20, currentParticipants: ["member-1", "member-3"], category: "Yoga", description: "Strengthen your body and calm your mind with power yoga flows." },
  { id: "cls-2", name: "HIIT Blast", trainer: "Mike Ross", schedule: "Tue, Thu", time: "06:00 AM", maxParticipants: 15, currentParticipants: ["member-2", "member-4", "member-5"], category: "Cardio", description: "High-intensity interval training to burn maximum calories." },
  { id: "cls-3", name: "Spin Cycle", trainer: "Mike Ross", schedule: "Mon, Wed, Fri", time: "05:30 PM", maxParticipants: 25, currentParticipants: ["member-1"], category: "Cardio", description: "Indoor cycling class with energizing music and varied intensity." },
  { id: "cls-4", name: "Strength Foundations", trainer: "Sarah Connor", schedule: "Tue, Thu, Sat", time: "08:00 AM", maxParticipants: 12, currentParticipants: ["member-2", "member-3", "member-6"], category: "Strength", description: "Learn proper form for all major lifts." },
  { id: "cls-5", name: "Flex & Stretch", trainer: "Sarah Connor", schedule: "Sat, Sun", time: "09:00 AM", maxParticipants: 30, currentParticipants: [], category: "Flexibility", description: "Deep stretching and mobility work for recovery." },
  { id: "cls-6", name: "Boxing Fit", trainer: "Mike Ross", schedule: "Mon, Wed", time: "06:30 PM", maxParticipants: 16, currentParticipants: ["member-4", "member-5", "member-1", "member-2"], category: "Combat", description: "Boxing-inspired fitness class combining cardio and strength." },
];

export const subscriptionPlans = [
  { id: "monthly", name: "Monthly", price: 69, duration: "1 month", features: ["Full gym access", "Locker room", "Free WiFi"] },
  { id: "quarterly", name: "Quarterly", price: 179, duration: "3 months", features: ["Full gym access", "Locker room", "Free WiFi", "1 free class/week", "Diet consultation"], popular: true },
  { id: "yearly", name: "Yearly", price: 599, duration: "12 months", features: ["Full gym access", "Locker room", "Free WiFi", "Unlimited classes", "Personal trainer session", "Diet plan", "Merchandise discount"] },
];
