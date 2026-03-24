import React, { createContext, useContext, useState, ReactNode } from "react";
import { members as initialMembers, trainers as initialTrainers, subscriptions as initialSubs, gymClasses as initialClasses, Member, Trainer, Subscription, GymClass } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

interface GymContextType {
  members: Member[];
  trainers: Trainer[];
  subscriptions: Subscription[];
  gymClasses: GymClass[];
  addMember: (m: Omit<Member, "id" | "joinDate" | "role">) => void;
  updateMember: (id: string, data: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  addTrainer: (t: Omit<Trainer, "id" | "joinDate" | "role" | "memberIds">) => void;
  assignMemberToTrainer: (memberId: string, trainerId: string) => void;
  bookClass: (classId: string, memberId: string) => void;
  cancelBooking: (classId: string, memberId: string) => void;
}

const GymContext = createContext<GymContextType | undefined>(undefined);

export const GymProvider = ({ children }: { children: ReactNode }) => {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [trainersList, setTrainers] = useState<Trainer[]>(initialTrainers);
  const [subscriptionsList] = useState<Subscription[]>(initialSubs);
  const [classes, setClasses] = useState<GymClass[]>(initialClasses);

  const addMember = (m: Omit<Member, "id" | "joinDate" | "role">) => {
    const newMember: Member = { ...m, id: `member-${Date.now()}`, joinDate: new Date().toISOString().split("T")[0], role: "member", email: m.email || "", password: "member123" };
    setMembers((prev) => [...prev, newMember]);
    toast({ title: "Member added", description: `${m.name} has been registered.` });
  };

  const updateMember = (id: string, data: Partial<Member>) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...data } : m)));
    toast({ title: "Member updated" });
  };

  const deleteMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    toast({ title: "Member removed" });
  };

  const addTrainer = (t: Omit<Trainer, "id" | "joinDate" | "role" | "memberIds">) => {
    const newTrainer: Trainer = { ...t, id: `trainer-${Date.now()}`, joinDate: new Date().toISOString().split("T")[0], role: "trainer", memberIds: [], email: t.email || "", password: "trainer123" };
    setTrainers((prev) => [...prev, newTrainer]);
    toast({ title: "Trainer added", description: `${t.name} is now on the team.` });
  };

  const assignMemberToTrainer = (memberId: string, trainerId: string) => {
    setTrainers((prev) => prev.map((t) => t.id === trainerId ? { ...t, memberIds: [...new Set([...t.memberIds, memberId])] } : t));
    setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, trainerId } : m)));
    toast({ title: "Member assigned to trainer" });
  };

  const bookClass = (classId: string, memberId: string) => {
    setClasses((prev) => prev.map((c) => {
      if (c.id !== classId) return c;
      if (c.currentParticipants.length >= c.maxParticipants) {
        toast({ title: "Class full", description: "This class has reached its limit.", variant: "destructive" });
        return c;
      }
      if (c.currentParticipants.includes(memberId)) {
        toast({ title: "Already booked", variant: "destructive" });
        return c;
      }
      toast({ title: "Class booked!", description: `You're in for ${c.name}` });
      return { ...c, currentParticipants: [...c.currentParticipants, memberId] };
    }));
  };

  const cancelBooking = (classId: string, memberId: string) => {
    setClasses((prev) => prev.map((c) =>
      c.id === classId ? { ...c, currentParticipants: c.currentParticipants.filter((p) => p !== memberId) } : c
    ));
    toast({ title: "Booking cancelled" });
  };

  return (
    <GymContext.Provider value={{ members, trainers: trainersList, subscriptions: subscriptionsList, gymClasses: classes, addMember, updateMember, deleteMember, addTrainer, assignMemberToTrainer, bookClass, cancelBooking }}>
      {children}
    </GymContext.Provider>
  );
};

export const useGym = () => {
  const ctx = useContext(GymContext);
  if (!ctx) throw new Error("useGym must be used within GymProvider");
  return ctx;
};
