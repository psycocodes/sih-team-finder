"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface Team {
  id: number;
  teamName: string;
  leadName: string;
  phone: string;
  psNumber?: string;
}

export const AddTeamDialog = ({
  onAddTeam,
}: {
  onAddTeam: (
    team: Omit<Team, "id"> & { psNumber?: string }
  ) => Promise<boolean>;
}) => {
  const [open, setOpen] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [leadName, setLeadName] = useState("");
  const [phone, setPhone] = useState("");
  const [psNumber, setPsNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (teamName && leadName && phone) {
      try {
        setLoading(true);
        await onAddTeam({ teamName, leadName, phone, psNumber });
        setTeamName("");
        setLeadName("");
        setPhone("");
        setPsNumber("");
        setOpen(false);
      } catch (error) {
        console.error("Failed to add team:", error);
        // You could add a toast notification here
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Team
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Advertise Your Team</DialogTitle>
          <DialogDescription>
            Share your team details to connect with talented individuals.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="teamName">Team Name *</Label>
            <Input
              id="teamName"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter your team name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="leadName">Team Lead Name *</Label>
            <Input
              id="leadName"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              placeholder="Lead name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Contact Phone *</Label>
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="psNumber">PS Number (SIH25XXX)</Label>
            <Input
              id="psNumber"
              value={psNumber}
              onChange={(e) => setPsNumber(e.target.value)}
              placeholder="Enter XXX from SIH25XXX"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Publishing..." : "Publish Team"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
