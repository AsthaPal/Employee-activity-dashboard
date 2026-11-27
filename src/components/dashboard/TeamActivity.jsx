
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { useDashboardStore } from "../../store/useDashboardStore";

export function TeamActivity() {
  const { teamMembers } = useDashboardStore();

  // Group members by team
  const teams = teamMembers.reduce((acc, member) => {
    const teamName = member.team || "Unassigned";

    if (!acc[teamName]) {
      acc[teamName] = [];
    }

    acc[teamName].push(member);
    return acc;
  }, {});

  // Generate initials from the employee's name
  const getInitials = (name = "") =>
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .toUpperCase();

  return (
    <div className="space-y-6">
      {Object.entries(teams).map(([teamName, members]) => (
        <Card key={teamName} className="overflow-hidden">
          <CardHeader className="bg-secondary/50 border-b py-3">
            <CardTitle className="text-lg flex items-center justify-between">
              {teamName} Team
              <Badge variant="outline">
                {members.length} Members
              </Badge>
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="space-y-6">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    {/* Initials instead of employee photo */}
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700"
                      title={member.name}
                      aria-label={member.name}
                    >
                      {getInitials(member.name)}
                    </div>

                    <div>
                      <p className="text-sm font-medium leading-none">
                        {member.name}
                      </p>

                      <p className="text-xs text-muted-foreground mt-1">
                        {member.currentTask
                          ? `Working on: ${member.currentTask}`
                          : member.role}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-muted-foreground mb-1">
                      {member.lastActive}
                    </div>

                    <Badge
                      variant={
                        member.status === "online"
                          ? "success"
                          : member.status === "busy"
                            ? "destructive"
                            : member.status === "away"
                              ? "secondary"
                              : "outline"
                      }
                    >
                      {member.status.charAt(0).toUpperCase() +
                        member.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
