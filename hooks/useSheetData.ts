import { useState, useEffect, useCallback } from "react";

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

export function useTeams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeams = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/teams");
      const data = await response.json();

      if (data.success) {
        setTeams(data.teams);
        setError(null);
      } else {
        setError(data.error || "Failed to fetch teams");
      }
    } catch (err) {
      setError("Network error while fetching teams");
    } finally {
      setLoading(false);
    }
  }, []);

  const addTeam = async (
    teamData: Omit<Team, "id"> & { psNumber?: string }
  ) => {
    try {
      const response = await fetch("/api/teams", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(teamData),
      });

      const result = await response.json();
      if (result.success) {
        // Refresh teams data
        await fetchTeams();
        return true;
      } else {
        throw new Error(result.error || "Failed to add team");
      }
    } catch (err) {
      console.error("Error adding team:", err);
      throw err;
    }
  };

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  return { teams, loading, error, addTeam, refetch: fetchTeams };
}

export function useTeammates() {
  const [teammates, setTeammates] = useState<Teammate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeammates = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/teammates");
      const data = await response.json();

      if (data.success) {
        setTeammates(data.teammates);
        setError(null);
      } else {
        setError(data.error || "Failed to fetch teammates");
      }
    } catch (err) {
      setError("Network error while fetching teammates");
    } finally {
      setLoading(false);
    }
  }, []);

  const addTeammate = async (teammateData: Omit<Teammate, "id">) => {
    try {
      const response = await fetch("/api/teammates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(teammateData),
      });

      const result = await response.json();
      if (result.success) {
        // Refresh teammates data
        await fetchTeammates();
        return true;
      } else {
        throw new Error(result.error || "Failed to add teammate");
      }
    } catch (err) {
      console.error("Error adding teammate:", err);
      throw err;
    }
  };

  useEffect(() => {
    fetchTeammates();
  }, [fetchTeammates]);

  return { teammates, loading, error, addTeammate, refetch: fetchTeammates };
}
