import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

export default function TeamPreview({
  employees,

  onSelect,
}) {
  return (
    <div>
      <h2
        className="
          mb-4
          text-xl
          font-semibold
        "
      >
        My Team
      </h2>

      <div
        className="
          grid
          gap-5
          md:grid-cols-2
        "
      >
        {employees.map((employee) => (
          <Card
            key={employee._id}
            className="
                rounded-3xl
                transition-all
                duration-300
                hover:shadow-xl
                hover:-translate-y-1
              "
          >
            <CardContent
              className="
                  flex
                  items-center
                  justify-between
                  p-6
                "
            >
              <div
                className="
                    flex
                    items-center
                    gap-4
                  "
              >
                <Avatar
                  className="
                      h-12
                      w-12
                    "
                >
                  <AvatarFallback>
                    {employee.name

                      .split(" ")

                      .map((word) => word[0])

                      .join("")

                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <h3
                    className="
                        font-semibold
                      "
                  >
                    {employee.name}
                  </h3>

                  <p
                    className="
                        text-sm
                        text-muted-foreground
                      "
                  >
                    {employee.designation}
                  </p>
                </div>
              </div>

              <Button
                onClick={() => onSelect(employee)}
                className="
                    rounded-xl
                    bg-black
                    hover:bg-white
                    hover:text-black
                    hover:border
                  "
              >
                Give Feedback
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
