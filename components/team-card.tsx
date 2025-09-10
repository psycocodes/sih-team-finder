import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Phone, Copy, Hash, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Team {
  id: number;
  teamName: string;
  leadName: string;
  phone: string;
  psNumber?: string;
}

export const TeamCard = ({ team }: { team: Team }) => {
  const [copied, setCopied] = useState(false);

  const copyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText(team.phone);
      setCopied(true);
      toast.success("Phone number copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy phone number:", err);
      toast.error("Failed to copy phone number");
    }
  };

  return (
    <Card className="group relative overflow-hidden hover:shadow-md transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 group-hover:text-primary transition-colors">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
            <Users className="h-4 w-4" />
          </div>
          <span className="text-balance">{team.teamName}</span>
        </CardTitle>
        <CardDescription className="ml-11">
          Led by <span className="font-medium">{team.leadName}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span className="font-mono">{team.phone}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={copyPhoneNumber}
            className="h-8 w-8 p-0 hover:bg-primary/10"
          >
            {copied ? (
              <Check className="h-3 w-3 text-green-600" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </Button>
        </div>
        {team.psNumber && (
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Hash className="h-4 w-4" />
            <span className="font-mono">SIH25{team.psNumber}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
