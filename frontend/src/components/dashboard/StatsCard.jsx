import { Users, Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export default function StatsCards({ teamCount = 0, receivedFeedback = 0 }) {
  const stats = [
    {
      title: "Team Members",
      value: teamCount,
      icon: Users,
    },
    {
      title: "Feedback Received",
      value: receivedFeedback,
      icon: Star,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.title}
            className="
              rounded-3xl
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-xl
              cursor-pointer
            "
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>

                  <h2 className="mt-3 text-4xl font-bold">{stat.value}</h2>
                </div>

                <div
                  className="
                    rounded-2xl
                    bg-black
                    p-3
                    text-white
                  "
                >
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
