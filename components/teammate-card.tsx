import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  User,
  Phone,
  Briefcase,
  ExternalLink,
  Copy,
  Check,
  Code,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Teammate {
  id: number;
  name: string;
  phone: string;
  skills: string;
  resumeUrl: string;
  portfolioUrl: string;
}

export const TeammateCard = ({ teammate }: { teammate: Teammate }) => {
  const [copied, setCopied] = useState(false);

  const copyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText(teammate.phone);
      setCopied(true);
      toast.success("Phone number copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy phone number:", err);
      toast.error("Failed to copy phone number");
    }
  };

  // Parse skills into individual tags
  const skillsArray = teammate.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0);

  return (
    <Card className="group relative overflow-hidden hover:shadow-md transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 group-hover:text-primary transition-colors">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
            <User className="h-4 w-4" />
          </div>
          <span className="text-balance">{teammate.name}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Skills Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Code className="h-4 w-4" />
            <span className="font-medium">Skills</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skillsArray.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Phone Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span className="font-mono">{teammate.phone}</span>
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

        {/* Links Section */}
        {(teammate.resumeUrl && teammate.resumeUrl !== "#") ||
        (teammate.portfolioUrl && teammate.portfolioUrl !== "#") ? (
          <div className="flex items-center gap-4 pt-2 border-t border-border/50">
            {teammate.resumeUrl && teammate.resumeUrl !== "#" && (
              <a
                href={teammate.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline transition-colors"
              >
                <Briefcase className="h-4 w-4" />
                Resume
              </a>
            )}
            {teammate.portfolioUrl && teammate.portfolioUrl !== "#" && (
              <a
                href={teammate.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                Portfolio
              </a>
            )}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
};
