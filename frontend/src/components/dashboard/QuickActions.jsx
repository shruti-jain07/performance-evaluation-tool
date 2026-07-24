import { useNavigate } from "react-router-dom";

import { MessageSquarePlus, Users, History } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export default function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Give Feedback",
      icon: MessageSquarePlus,
      route: "/team",
    },
    {
      title: "View Team",
      icon: Users,
      route: "/team",
    },
    {
      title: "Feedback History",
      icon: History,
      route: "/feedback/history",
    },
  ];

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Quick Actions</h2>

      <div className="grid gap-6 md:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Card
              key={action.title}
              onClick={() => navigate(action.route)}
              className="
                cursor-pointer
                rounded-3xl
                transition-all
                duration-300
                hover:bg-black
                hover:text-white
                hover:-translate-y-1
              "
            >
              <CardContent
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-5
                  py-10
                "
              >
                <Icon className="h-10 w-10" />

                <h3 className="font-semibold">{action.title}</h3>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
