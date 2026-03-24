import { useGym } from "@/context/GymContext";
import { useAuth } from "@/context/AuthContext";
import { subscriptionPlans } from "@/data/mockData";
import { Check, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const Subscriptions = () => {
  const { subscriptions, members } = useGym();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">Subscriptions</h1>
        <p className="text-muted-foreground mt-1">{isAdmin ? "Manage all subscriptions" : "Choose a plan that fits you"}</p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subscriptionPlans.map((plan) => (
          <div key={plan.id} className={`glass-card p-6 relative ${plan.popular ? "glow-border" : ""}`}>
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground">Most Popular</span>
            )}
            <h3 className="font-display font-bold text-xl text-foreground">{plan.name}</h3>
            <p className="text-muted-foreground text-sm mt-1">{plan.duration}</p>
            <div className="mt-4 mb-6">
              <span className="text-4xl font-display font-bold text-foreground">${plan.price}</span>
              <span className="text-muted-foreground text-sm">/{plan.duration}</span>
            </div>
            <ul className="space-y-2 mb-6">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <Button className={`w-full ${plan.popular ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
              onClick={() => toast({ title: "Coming soon", description: "Payment integration will be added." })}>
              Get Started
            </Button>
          </div>
        ))}
      </div>

      {/* Active subscriptions table (admin) */}
      {isAdmin && (
        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-display font-semibold text-foreground">All Subscriptions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-muted-foreground font-medium">Member</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Plan</th>
                  <th className="text-left p-4 text-muted-foreground font-medium hidden sm:table-cell">End Date</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((s) => {
                  const member = members.find((m) => m.id === s.memberId);
                  return (
                    <tr key={s.id} className="border-b border-border/50 hover:bg-secondary/30">
                      <td className="p-4 text-foreground font-medium">{member?.name || "Unknown"}</td>
                      <td className="p-4 text-muted-foreground capitalize">{s.plan}</td>
                      <td className="p-4 text-muted-foreground hidden sm:table-cell">{s.endDate}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                          s.status === "active" ? "bg-success/20 text-success" : s.status === "expiring" ? "bg-warning/20 text-warning" : "bg-destructive/20 text-destructive"
                        }`}>
                          {s.status === "expiring" && <AlertTriangle className="w-3 h-3" />}
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subscriptions;
