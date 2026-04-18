import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { useDashboardStore } from "../../store/useDashboardStore";
import {
  Users,
  Clock,
  Calendar as CalendarIcon,
  CheckCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { focusTimeHistory } from "../../data/mockData";

export function OverviewMetrics() {
  const { metrics } = useDashboardStore();

  const cards = [
    {
      title: "Online Members",
      value: `${metrics.onlineCount} / ${metrics.totalTeam}`,
      icon: Users,
      trend: "+2 since yesterday",
      color: "text-blue-500",
    },
    {
      title: "Total Focus Time",
      value: `${metrics.totalFocusTime}h`,
      icon: Clock,
      trend: "Avg 4.5h per user",
      color: "text-purple-500",
    },
    {
      title: "Meetings Today",
      value: metrics.meetingsToday.toString(),
      icon: CalendarIcon,
      trend: "2 blocks remaining",
      color: "text-orange-500",
    },
    {
      title: "Task Completion",
      value: `${metrics.taskCompletionRate}%`,
      icon: CheckCircle,
      trend: "+12% this week",
      color: "text-green-500",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, idx) => (
          <Card key={idx} className="transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{card.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Team Focus Time History</CardTitle>
        </CardHeader>
        <CardContent className="pl-0">
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={focusTimeHistory}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}h`}
                />
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="hsl(var(--border))"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ color: "hsl(var(--foreground))" }}
                />

                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="hsl(var(--primary))"
                  fillOpacity={1}
                  fill="url(#colorHours)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
