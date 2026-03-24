import { useState } from "react";
import { useGym } from "@/context/GymContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Plus, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { Member } from "@/data/mockData";

const ITEMS_PER_PAGE = 5;

const Members = () => {
  const { members, trainers, addMember, updateMember, deleteMember } = useGym();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", weight: "", height: "", goal: "" });

  const filtered = members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openAdd = () => {
    setEditingMember(null);
    setForm({ name: "", email: "", phone: "", weight: "", height: "", goal: "" });
    setDialogOpen(true);
  };

  const openEdit = (m: Member) => {
    setEditingMember(m);
    setForm({ name: m.name, email: m.email, phone: m.phone || "", weight: String(m.weight || ""), height: String(m.height || ""), goal: m.goal || "" });
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMember) {
      updateMember(editingMember.id, { name: form.name, email: form.email, phone: form.phone, weight: Number(form.weight) || undefined, height: Number(form.height) || undefined, goal: form.goal });
    } else {
      addMember({ name: form.name, email: form.email, phone: form.phone, password: "member123", weight: Number(form.weight) || undefined, height: Number(form.height) || undefined, goal: form.goal } as any);
    }
    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Members</h1>
          <p className="text-muted-foreground mt-1">{members.length} total members</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAdd} className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" /> Add Member
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="font-display">{editingMember ? "Edit Member" : "Add Member"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-3 mt-2">
              <Input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-secondary border-border" required />
              <Input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-secondary border-border" required />
              <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-secondary border-border" />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Weight (kg)" type="number" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} className="bg-secondary border-border" />
                <Input placeholder="Height (cm)" type="number" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} className="bg-secondary border-border" />
              </div>
              <Input placeholder="Fitness Goal" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="bg-secondary border-border" />
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">{editingMember ? "Update" : "Add"} Member</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search members..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-10 bg-secondary border-border" />
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted-foreground font-medium">Name</th>
                <th className="text-left p-4 text-muted-foreground font-medium hidden md:table-cell">Email</th>
                <th className="text-left p-4 text-muted-foreground font-medium hidden lg:table-cell">Trainer</th>
                <th className="text-left p-4 text-muted-foreground font-medium hidden sm:table-cell">Goal</th>
                <th className="text-right p-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((m) => {
                const trainer = trainers.find((t) => t.id === m.trainerId);
                return (
                  <tr key={m.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium text-primary">{m.name.charAt(0)}</div>
                        <span className="text-foreground font-medium">{m.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground hidden md:table-cell">{m.email}</td>
                    <td className="p-4 text-muted-foreground hidden lg:table-cell">{trainer?.name || "Unassigned"}</td>
                    <td className="p-4 hidden sm:table-cell">
                      {m.goal && <span className="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">{m.goal}</span>}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(m)} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground"><Pencil className="w-4 h-4" /></button>
                        <button onClick={() => deleteMember(m.id)} className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-border">
            <p className="text-xs text-muted-foreground">Page {page} of {totalPages}</p>
            <div className="flex gap-1">
              <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-secondary disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-secondary disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Members;
