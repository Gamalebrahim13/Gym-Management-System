import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Dumbbell, Flame, Target, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface WorkoutPlan {
  title: string;
  description: string;
  bmi: number;
  bmiCategory: string;
  dailyCalories: number;
  schedule: { day: string; workout: string; duration: string }[];
  tips: string[];
}

const generatePlan = (weight: number, height: number, goal: string): WorkoutPlan => {
  const heightM = height / 100;
  const bmi = Number((weight / (heightM * heightM)).toFixed(1));
  const bmiCategory = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";

  const plans: Record<string, { schedule: WorkoutPlan["schedule"]; tips: string[]; calories: number }> = {
    "Lose Weight": {
      calories: Math.round(weight * 24 - 500),
      schedule: [
        { day: "Monday", workout: "HIIT Cardio + Core", duration: "45 min" },
        { day: "Tuesday", workout: "Upper Body Strength", duration: "50 min" },
        { day: "Wednesday", workout: "Yoga & Flexibility", duration: "40 min" },
        { day: "Thursday", workout: "Lower Body Strength", duration: "50 min" },
        { day: "Friday", workout: "Full Body HIIT", duration: "45 min" },
        { day: "Saturday", workout: "Outdoor Cardio (Run/Cycle)", duration: "60 min" },
        { day: "Sunday", workout: "Rest & Stretching", duration: "20 min" },
      ],
      tips: ["Maintain a caloric deficit of ~500 cal/day", "Focus on high-protein meals", "Stay hydrated — 3L water daily", "Sleep 7-8 hours for recovery", "Track progress weekly"],
    },
    "Build Muscle": {
      calories: Math.round(weight * 30 + 300),
      schedule: [
        { day: "Monday", workout: "Chest & Triceps", duration: "60 min" },
        { day: "Tuesday", workout: "Back & Biceps", duration: "60 min" },
        { day: "Wednesday", workout: "Legs & Glutes", duration: "55 min" },
        { day: "Thursday", workout: "Shoulders & Arms", duration: "55 min" },
        { day: "Friday", workout: "Full Body Compound", duration: "60 min" },
        { day: "Saturday", workout: "Weak Point Training", duration: "45 min" },
        { day: "Sunday", workout: "Active Recovery", duration: "30 min" },
      ],
      tips: ["Eat 1.6-2.2g protein per kg bodyweight", "Progressive overload each week", "Creatine can help performance", "Rest 2-3 min between heavy sets", "Prioritize compound movements"],
    },
    "General Fitness": {
      calories: Math.round(weight * 28),
      schedule: [
        { day: "Monday", workout: "Cardio & Core", duration: "40 min" },
        { day: "Tuesday", workout: "Full Body Strength", duration: "45 min" },
        { day: "Wednesday", workout: "Yoga / Pilates", duration: "40 min" },
        { day: "Thursday", workout: "HIIT Circuit", duration: "35 min" },
        { day: "Friday", workout: "Upper Body + Cardio", duration: "45 min" },
        { day: "Saturday", workout: "Outdoor Activity", duration: "60 min" },
        { day: "Sunday", workout: "Rest", duration: "—" },
      ],
      tips: ["Mix cardio and strength equally", "Aim for 150 min moderate exercise/week", "Stretch before and after workouts", "Eat balanced macros", "Listen to your body"],
    },
    Flexibility: {
      calories: Math.round(weight * 26),
      schedule: [
        { day: "Monday", workout: "Dynamic Stretching + Yoga", duration: "50 min" },
        { day: "Tuesday", workout: "Pilates Core", duration: "40 min" },
        { day: "Wednesday", workout: "Mobility & Foam Rolling", duration: "35 min" },
        { day: "Thursday", workout: "Power Yoga Flow", duration: "50 min" },
        { day: "Friday", workout: "Dance / Barre", duration: "45 min" },
        { day: "Saturday", workout: "Deep Stretch Session", duration: "40 min" },
        { day: "Sunday", workout: "Meditation & Light Stretch", duration: "30 min" },
      ],
      tips: ["Hold stretches for 30+ seconds", "Never bounce during stretches", "Warm up before deep stretching", "Breathe deeply and consistently", "Progress gradually — don't force"],
    },
  };

  const chosen = plans[goal] || plans["General Fitness"];

  return {
    title: `${goal} Plan`,
    description: `Personalized plan based on your BMI of ${bmi} (${bmiCategory})`,
    bmi,
    bmiCategory,
    dailyCalories: chosen.calories,
    schedule: chosen.schedule,
    tips: chosen.tips,
  };
};

const Fitness = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setPlan(null);
    setTimeout(() => {
      setPlan(generatePlan(Number(weight), Number(height), goal));
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">Fitness AI</h1>
        <p className="text-muted-foreground mt-1">Get a personalized workout recommendation</p>
      </div>

      <div className="glass-card p-6 max-w-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground">Smart Recommendation</h3>
            <p className="text-xs text-muted-foreground">Enter your details below</p>
          </div>
        </div>
        <form onSubmit={handleGenerate} className="space-y-4">
          <Input placeholder="Weight (kg)" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="bg-secondary border-border" required min={30} max={300} />
          <Input placeholder="Height (cm)" type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="bg-secondary border-border" required min={100} max={250} />
          <Select value={goal} onValueChange={setGoal}>
            <SelectTrigger className="bg-secondary border-border"><SelectValue placeholder="Select your goal" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Lose Weight">Lose Weight</SelectItem>
              <SelectItem value="Build Muscle">Build Muscle</SelectItem>
              <SelectItem value="General Fitness">General Fitness</SelectItem>
              <SelectItem value="Flexibility">Flexibility</SelectItem>
            </SelectContent>
          </Select>
          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={loading || !goal}>
            {loading ? (
              <div className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" /> Analyzing...</div>
            ) : (
              <><Brain className="w-4 h-4 mr-2" /> Generate Plan</>
            )}
          </Button>
        </form>
      </div>

      <AnimatePresence>
        {plan && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="space-y-4">
            {/* BMI & Calories */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="stat-card">
                <div className="flex items-center gap-2 mb-1"><Target className="w-4 h-4 text-primary" /><span className="text-xs text-muted-foreground">BMI</span></div>
                <p className="text-2xl font-display font-bold text-foreground">{plan.bmi}</p>
                <p className="text-xs text-muted-foreground">{plan.bmiCategory}</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center gap-2 mb-1"><Flame className="w-4 h-4 text-warning" /><span className="text-xs text-muted-foreground">Daily Calories</span></div>
                <p className="text-2xl font-display font-bold text-foreground">{plan.dailyCalories}</p>
                <p className="text-xs text-muted-foreground">kcal/day</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center gap-2 mb-1"><Dumbbell className="w-4 h-4 text-info" /><span className="text-xs text-muted-foreground">Goal</span></div>
                <p className="text-2xl font-display font-bold text-foreground">{goal}</p>
                <p className="text-xs text-muted-foreground">Selected plan</p>
              </div>
            </div>

            {/* Schedule */}
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold text-lg text-foreground mb-4">Weekly Schedule</h3>
              <div className="space-y-2">
                {plan.schedule.map((s) => (
                  <div key={s.day} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary/80 transition-colors">
                    <span className="text-sm font-medium text-foreground w-24 shrink-0">{s.day}</span>
                    <span className="text-sm text-muted-foreground flex-1">{s.workout}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {s.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold text-lg text-foreground mb-4">Pro Tips</h3>
              <ul className="space-y-2">
                {plan.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-medium shrink-0 mt-0.5">{i + 1}</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Fitness;
