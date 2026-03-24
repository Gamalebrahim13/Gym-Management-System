import { useAuth } from "@/context/AuthContext";
import { useGym } from "@/context/GymContext";
import StatCard from "@/components/StatCard";
import { Users, Dumbbell, CreditCard, CalendarDays, AlertTriangle, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const { members, trainers, subscriptions, gymClasses } = useGym();

  const activeMembers = members.length;
  const activeSubs = subscriptions.filter((s) => s.status === "active").length;
  const expiringSubs = subscriptions.filter((s) => s.status === "expiring").length;
  const totalRevenue = subscriptions.reduce((sum, s) => sum + s.price, 0);
  const totalBooked = gymClasses.reduce((sum, c) => sum + c.currentParticipants.length, 0);

  if (user?.role === "admin") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {user.name}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Members" value={activeMembers} icon={Users} trend="12% this month" trendUp />
          <StatCard title="Trainers" value={trainers.length} icon={Dumbbell} />
          <StatCard title="Active Subscriptions" value={activeSubs} icon={CreditCard} trend={`${expiringSubs} expiring soon`} />
          <StatCard title="Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={TrendingUp} trend="8% growth" trendUp />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">Expiring Subscriptions</h3>
            {subscriptions.filter((s) => s.status === "expiring" || s.status === "expired").map((s) => {
              const member = members.find((m) => m.id === s.memberId);
              return (
                <div key={s.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{member?.name || "Unknown"}</p>
                    <p className="text-xs text-muted-foreground">{s.plan} plan · Ends {s.endDate}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${s.status === "expired" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"}`}>
                    {s.status}
                  </span>
                </div>
              );
            })}
            {subscriptions.filter((s) => s.status !== "active").length === 0 && <p className="text-sm text-muted-foreground">No alerts</p>}
          </div>
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">Popular Classes</h3>
            {gymClasses.sort((a, b) => b.currentParticipants.length - a.currentParticipants.length).slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.trainer} · {c.schedule}</p>
                </div>
                <span className="text-xs text-muted-foreground">{c.currentParticipants.length}/{c.maxParticipants}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (user?.role === "trainer") {
    const trainer = trainers.find((t) => t.email === user.email);
    const myMembers = members.filter((m) => trainer?.memberIds.includes(m.id));
    const myClasses = gymClasses.filter((c) => c.trainer === user.name);
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Trainer Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome, {user.name}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard title="My Members" value={myMembers.length} icon={Users} />
          <StatCard title="My Classes" value={myClasses.length} icon={CalendarDays} />
          <StatCard title="Total Bookings" value={myClasses.reduce((s, c) => s + c.currentParticipants.length, 0)} icon={TrendingUp} />
        </div>
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-lg text-foreground mb-4">Assigned Members</h3>
          <div className="space-y-3">
            {myMembers.map((m) => (
              <div key={m.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary">{m.name.charAt(0)}</div>
                <div>
                  <p className="text-sm font-medium text-foreground">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.goal || "No goal set"}</p>
                </div>
              </div>
            ))}
            {myMembers.length === 0 && <p className="text-sm text-muted-foreground">No members assigned yet.</p>}
          </div>
        </div>
      </div>
    );
  }

  // Member dashboard
  const memberData = members.find((m) => m.email === user?.email);
  const mySub = subscriptions.find((s) => s.memberId === memberData?.id);
  const myClasses = gymClasses.filter((c) => memberData && c.currentParticipants.includes(memberData.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">My Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome, {user?.name}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="My Classes" value={myClasses.length} icon={CalendarDays} />
        <StatCard title="Subscription" value={mySub ? mySub.plan : "None"} icon={CreditCard} />
        <StatCard title="Status" value={mySub?.status || "N/A"} icon={mySub?.status === "expiring" ? AlertTriangle : TrendingUp} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-lg text-foreground mb-4">My Booked Classes</h3>
          {myClasses.map((c) => (
            <div key={c.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="text-sm font-medium text-foreground">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.schedule} · {c.time}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">{c.category}</span>
            </div>
          ))}
          {myClasses.length === 0 && <p className="text-sm text-muted-foreground">No classes booked yet.</p>}
        </div>
        {mySub && (
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">Subscription Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Plan</span><span className="text-foreground capitalize font-medium">{mySub.plan}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Start</span><span className="text-foreground">{mySub.startDate}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Expires</span><span className="text-foreground">{mySub.endDate}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Price</span><span className="text-foreground font-medium">${mySub.price}</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
