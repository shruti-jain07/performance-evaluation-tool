import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { Search, Users, Mail, ClipboardCheck, Eye } from "lucide-react";

import useAuth from "@/hooks/useAuth";

import { getTeamMembers } from "@/api/employee.api";

import { getEmployeeFeedbackHistory } from "@/api/feedback.api";

import { Card, CardContent } from "@/components/ui/card";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Skeleton } from "@/components/ui/skeleton";

export default function Team() {
  const { employee } = useAuth();

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const mode = searchParams.get("mode");

  const [loading, setLoading] = useState(true);

  const [teamMembers, setTeamMembers] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!employee) return;

    fetchTeam();
  }, [employee]);

  const fetchTeam = async () => {
    try {
      setLoading(true);

      const members = await getTeamMembers(employee._id);

      const currentMonth = new Date().toISOString().slice(0, 7);

      const membersWithStatus = await Promise.all(
        members.map(async (member) => {
          const history = await getEmployeeFeedbackHistory(member._id);

          const submitted = history.some(
            (feedback) => feedback.month === currentMonth,
          );

          return {
            ...member,
            submitted,
          };
        }),
      );

      setTeamMembers(membersWithStatus);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = useMemo(() => {
    return teamMembers.filter((member) =>
      member.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [teamMembers, search]);

  const handleAction = (member) => {
    if (member.submitted) {
      navigate(`/feedback/view/${member._id}`);

      return;
    }

    navigate(`/feedback/new/${member._id}`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {mode === "feedback" ? "Give Feedback" : "My Team"}
          </h1>

          <p className="mt-2 text-muted-foreground">
            {mode === "feedback"
              ? "Choose an employee to start the monthly evaluation."
              : "Manage your direct reports."}
          </p>
        </div>
      </div>

      {/* Search */}

      <div className="relative max-w-md">
        <Search
          className="
            absolute
            left-3
            top-3
            h-5
            w-5
            text-muted-foreground
          "
        />

        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search employee..."
          className="pl-10 h-11 rounded-xl"
        />
      </div>

      {/* Loading */}

      {loading && (
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index}>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-14 w-14 rounded-full" />

                <Skeleton className="h-5 w-40" />

                <Skeleton className="h-4 w-32" />

                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Employee Cards */}

      {!loading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.length > 0 ? (
            filteredMembers.map((member) => (
              <Card
                key={member._id}
                className="
                  rounded-3xl
                  border
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-14 w-14">
                        <AvatarFallback className="font-semibold">
                          {member.name
                            .split(" ")
                            .map((word) => word[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div>
                        <h2 className="text-lg font-semibold">{member.name}</h2>

                        <p className="text-sm text-muted-foreground">
                          {member.designation}
                        </p>
                      </div>
                    </div>

                    {member.submitted ? (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        Submitted
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Pending</Badge>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />

                    <span>{member.email}</span>
                  </div>

                  <div className="mt-6">
                    <Button
                      onClick={() => handleAction(member)}
                      className="
                        w-full
                        h-11
                        rounded-xl
                        bg-black
                        text-white
                        transition-all
                        duration-300
                        hover:bg-white
                        hover:text-black
                        hover:border
                      "
                    >
                      {member.submitted ? (
                        <>
                          <Eye className="mr-2 h-4 w-4" />
                          View Feedback
                        </>
                      ) : (
                        <>
                          <ClipboardCheck className="mr-2 h-4 w-4" />
                          Give Feedback
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="col-span-full rounded-3xl">
              <CardContent className="flex flex-col items-center justify-center py-20">
                <Users className="h-12 w-12 text-muted-foreground" />

                <h2 className="mt-4 text-xl font-semibold">
                  No Team Members Found
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  Try another search or check back later.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
