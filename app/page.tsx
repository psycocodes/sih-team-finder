"use client";

import * as React from "react";
import { useState, useMemo } from "react";
import {
  Search,
  PlusCircle,
  User,
  Briefcase,
  Phone,
  LinkIcon,
  Users,
  Building2,
  Loader2,
  Github,
  Linkedin,
} from "lucide-react";

// Import shadcn components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/theme-toggle";
import { AddTeamDialog } from "@/components/add-team-dialog";
import { AddTeammateDialog } from "@/components/add-teammate-dialog";
import { TeamCard } from "@/components/team-card";
import { TeammateCard } from "@/components/teammate-card";

// Import custom hooks
import { useTeams, useTeammates } from "@/hooks/useSheetData";

// Define types (these should match the hook types)
interface Team {
  id: number;
  teamName: string;
  leadName: string;
  phone: string;
  psNumber?: string;
}

interface Teammate {
  id: number;
  name: string;
  phone: string;
  skills: string;
  resumeUrl: string;
  portfolioUrl: string;
}

// --- MAIN PAGE COMPONENT ---

export default function TeamFinderPage() {
  // Use custom hooks for Google Sheets integration
  const {
    teams,
    loading: teamsLoading,
    error: teamsError,
    addTeam,
  } = useTeams();
  const {
    teammates,
    loading: teammatesLoading,
    error: teammatesError,
    addTeammate,
  } = useTeammates();

  const [teamSearch, setTeamSearch] = useState("");
  const [teammateSearch, setTeammateSearch] = useState("");

  const filteredTeams = useMemo(() => {
    return teams.filter(
      (team) =>
        team.teamName.toLowerCase().includes(teamSearch.toLowerCase()) ||
        team.leadName.toLowerCase().includes(teamSearch.toLowerCase())
    );
  }, [teams, teamSearch]);

  const filteredTeammates = useMemo(() => {
    return teammates.filter(
      (teammate) =>
        teammate.name.toLowerCase().includes(teammateSearch.toLowerCase()) ||
        teammate.skills.toLowerCase().includes(teammateSearch.toLowerCase())
    );
  }, [teammates, teammateSearch]);

  return (
    <div className="font-inter min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        {/* Header with theme toggle */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Team Finder</h1>
            <p className="text-muted-foreground mb-3">
              Find your next team or showcase your skills.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Made by Mohikshit Ghorai</span>
              <div className="flex items-center gap-2 ml-2">
                <a
                  href="https://linkedin.com/in/mohikshitghorai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-6 h-6 rounded-md hover:bg-primary/10 hover:text-primary transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/psycocodes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-6 h-6 rounded-md hover:bg-primary/10 hover:text-primary transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <Tabs defaultValue="teams" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="teams">
                <Users className="mr-2 h-4 w-4" />
                Teams
              </TabsTrigger>
              <TabsTrigger value="teammates">
                <User className="mr-2 h-4 w-4" />
                Talent
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="teams">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search teams and leads..."
                  className="pl-10"
                  value={teamSearch}
                  onChange={(e) => setTeamSearch(e.target.value)}
                />
              </div>
              <AddTeamDialog onAddTeam={addTeam} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamsLoading ? (
                <div className="col-span-full flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : teamsError ? (
                <div className="col-span-full py-12 text-center">
                  <p className="text-destructive">
                    Error loading teams: {teamsError}
                  </p>
                </div>
              ) : (
                filteredTeams.map((team) => (
                  <TeamCard key={team.id} team={team} />
                ))
              )}
            </div>
            {!teamsLoading && !teamsError && filteredTeams.length === 0 && (
              <div className="py-12 text-center">
                <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  No teams found matching your search.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="teammates">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or skills..."
                  className="pl-10"
                  value={teammateSearch}
                  onChange={(e) => setTeammateSearch(e.target.value)}
                />
              </div>
              <AddTeammateDialog onAddTeammate={addTeammate} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teammatesLoading ? (
                <div className="col-span-full flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : teammatesError ? (
                <div className="col-span-full py-12 text-center">
                  <p className="text-destructive">
                    Error loading teammates: {teammatesError}
                  </p>
                </div>
              ) : (
                filteredTeammates.map((teammate) => (
                  <TeammateCard key={teammate.id} teammate={teammate} />
                ))
              )}
            </div>
            {!teammatesLoading &&
              !teammatesError &&
              filteredTeammates.length === 0 && (
                <div className="py-12 text-center">
                  <User className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    No talent found matching your search.
                  </p>
                </div>
              )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
