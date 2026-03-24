import { useGym } from "@/context/GymContext";
import { useAuth } from "@/context/AuthContext";
import { members as allMembers } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { CalendarDays, Users, Clock } from "lucide-react";

const Classes = () => {
  const { gymClasses, bookClass, cancelBooking } = useGym();
  const { user } = useAuth();

  const currentMember = allMembers.find((m) => m.email === user?.email);
  const memberId = currentMember?.id || "";

  const categories = [...new Set(gymClasses.map((c) => c.category))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">Classes</h1>
        <p className="text-muted-foreground mt-1">Browse and book fitness classes</p>
      </div>

      {categories.map((cat) => (
        <div key={cat}>
          <h2 className="text-lg font-display font-semibold text-foreground mb-3">{cat}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {gymClasses.filter((c) => c.category === cat).map((c) => {
              const isBooked = c.currentParticipants.includes(memberId);
              const isFull = c.currentParticipants.length >= c.maxParticipants;
              return (
                <div key={c.id} className="glass-card p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display font-semibold text-foreground">{c.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${isFull ? "bg-destructive/20 text-destructive" : "bg-success/20 text-success"}`}>
                      {isFull ? "Full" : `${c.maxParticipants - c.currentParticipants.length} spots`}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">{c.description}</p>
                  <div className="space-y-2 mb-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2"><CalendarDays className="w-3.5 h-3.5" /> {c.schedule}</div>
                    <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {c.time}</div>
                    <div className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> {c.trainer}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="w-full bg-secondary rounded-full h-1.5 w-24">
                        <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${(c.currentParticipants.length / c.maxParticipants) * 100}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{c.currentParticipants.length}/{c.maxParticipants}</span>
                    </div>
                    {user?.role === "member" && (
                      isBooked ? (
                        <Button size="sm" variant="outline" className="border-destructive text-destructive hover:bg-destructive/10" onClick={() => cancelBooking(c.id, memberId)}>Cancel</Button>
                      ) : (
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90" disabled={isFull} onClick={() => bookClass(c.id, memberId)}>Book</Button>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Classes;
