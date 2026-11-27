import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { initialMeetings, initialTeamMembers } from "../../data/mockData";
import { Video } from "lucide-react";

export function CalendarMeetings() {
  const getAttendees = (ids) =>
    ids
      .map((id) => initialTeamMembers.find((member) => member.id === id))
      .filter(Boolean);

  const getInitials = (name = "") =>
    String(name)
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");

  const formatTime = (dateString) => {
    return new Date(Number(dateString)).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Today's Schedule</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="relative border-l-2 border-muted ml-3 space-y-6">
          {initialMeetings.map((meeting) => {
            const attendees = getAttendees(meeting.attendees);

            return (
              <div key={meeting.id} className="relative pl-6">
                <span className="absolute -left-[11px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-background ring-2 ring-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </span>

                <div className="flex flex-col space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">
                      {meeting.title}
                    </p>

                    <span className="shrink-0 text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-md">
                      {formatTime(meeting.startTime)} -{" "}
                      {formatTime(meeting.endTime)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center -space-x-2">
                      {attendees.slice(0, 3).map((attendee) => (
                        <div
                          key={attendee.id}
                          title={attendee.name}
                          aria-label={attendee.name}
                          className="relative z-0 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-background bg-indigo-100 text-indigo-700 text-xs font-bold"
                        >
                          {getInitials(attendee.name) || "?"}
                        </div>
                      ))}

                      {attendees.length > 3 && (
                        <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-secondary text-[10px] font-semibold">
                          +{attendees.length - 3}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      className="flex items-center space-x-1 text-xs font-medium text-primary hover:underline"
                    >
                      <Video size={14} />
                      <span>Join</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}