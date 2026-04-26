import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Activity,
  DollarSign,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Users",
    value: "2,345",
    change: "+12%",
    icon: Users,
    trend: "up",
  },
  {
    title: "Revenue",
    value: "$45,678",
    change: "+8%",
    icon: DollarSign,
    trend: "up",
  },
  {
    title: "Active Sessions",
    value: "156",
    change: "-3%",
    icon: Activity,
    trend: "down",
  },
  {
    title: "Growth Rate",
    value: "23.5%",
    change: "+2.1%",
    icon: TrendingUp,
    trend: "up",
  },
];

const recentActivity = [
  { action: "New user registered", time: "2 minutes ago" },
  { action: "Settings updated", time: "15 minutes ago" },
  { action: "Database backup completed", time: "1 hour ago" },
  { action: "New deployment pushed", time: "3 hours ago" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your application.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span
                  className={
                    stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                  }
                >
                  {stat.change}
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-sm">{item.action}</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {item.time}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
