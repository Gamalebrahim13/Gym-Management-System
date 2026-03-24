import { useState } from "react";
import { useGym } from "@/context/GymContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Users } from "lucide-react";

const Trainers = () => {
  const { trainers, members, addTrainer, assignMemberToTrainer } = useGym();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState("");
  const [selectedMember, setSelectedMember] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", specialty: "" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addTrainer({ name: form.name, email: form.email, phone: form.phone, specialty: form.specialty, password: "trainer123" } as any);
    setForm({ name: "", email: "", phone: "", specialty: "" });
    setDialogOpen(false);
  };

  const handleAssign = () => {
    if (selectedTrainer && selectedMember) {
      assignMemberToTrainer(selectedMember, selectedTrainer);
      setAssignOpen(false);
    }
  };

  const unassignedMembers = members.filter((m) => !m.trainerId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Trainers</h1>
          <p className="text-muted-foreground mt-1">{trainers.length} trainers on staff</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-border text-foreground hover:bg-secondary">
                <Users className="w-4 h-4 mr-2" /> Assign Member
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader><DialogTitle className="font-display">Assign Member to Trainer</DialogTitle></DialogHeader>
              <div className="space-y-4 mt-2">
                <Select value={selectedTrainer} onValueChange={setSelectedTrainer}>
                  <SelectTrigger className="bg-secondary border-border"><SelectValue placeholder="Select trainer" /></SelectTrigger>
                  <SelectContent>{trainers.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}</SelectContent>
                </Select>
                <Select value={selectedMember} onValueChange={setSelectedMember}>
                  <SelectTrigger className="bg-secondary border-border"><SelectValue placeholder="Select unassigned member" /></SelectTrigger>
                  <SelectContent>
                    {unassignedMembers.length === 0 ? <SelectItem value="_" disabled>All members assigned</SelectItem> : unassignedMembers.map((m) => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button onClick={handleAssign} className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={!selectedTrainer || !selectedMember}>Assign</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90"><Plus className="w-4 h-4 mr-2" /> Add Trainer</Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader><DialogTitle className="font-display">Add Trainer</DialogTitle></DialogHeader>
              <form onSubmit={handleAdd} className="space-y-3 mt-2">
                <Input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-secondary border-border" required />
                <Input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-secondary border-border" required />
                <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-secondary border-border" />
                <Input placeholder="Specialty" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} className="bg-secondary border-border" required />
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Add Trainer</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {trainers.map((t) => {
          const assignedMembers = members.filter((m) => t.memberIds.includes(m.id));
          return (
            <div key={t.id} className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-lg font-display font-bold text-primary">{t.name.charAt(0)}</div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{t.name}</h3>
                  <p className="text-xs text-muted-foreground">{t.specialty}</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <p className="text-xs text-muted-foreground">{t.email}</p>
                <p className="text-xs text-muted-foreground">{t.phone}</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground font-medium mb-2">Assigned Members ({assignedMembers.length})</p>
                <div className="flex flex-wrap gap-1">
                  {assignedMembers.map((m) => (
                    <span key={m.id} className="px-2 py-1 rounded-full text-xs bg-secondary text-secondary-foreground">{m.name.split(" ")[0]}</span>
                  ))}
                  {assignedMembers.length === 0 && <span className="text-xs text-muted-foreground">None</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Trainers;
