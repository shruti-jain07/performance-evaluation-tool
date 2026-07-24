import { useEffect, useState } from "react";

import useAuth from "@/hooks/useAuth";

import GreetingCard from "@/components/dashboard/GreetingCard";
import StatsCards from "@/components/dashboard/StatsCard";
import QuickActions from "@/components/dashboard/QuickActions";

import { getTeamMembers } from "@/api/employee.api";
import { getEmployeeFeedbackHistory } from "@/api/feedback.api";

export default function EmployeeDashboard() {
  const { employee } = useAuth();

  const [feedbackHistory, setFeedbackHistory] = useState([]);

  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const history = await getEmployeeFeedbackHistory(employee._id);

        setFeedbackHistory(history);

        const members = await getTeamMembers(employee._id);

        setTeamMembers(members);
      } catch (error) {
        console.log(error);
      }
    };

    if (employee) {
      fetchDashboardData();
    }
  }, [employee]);

  return (
    <div className="space-y-6">
      <GreetingCard name={employee?.name} designation={employee?.designation} />

      <StatsCards
        teamCount={teamMembers.length}
        receivedFeedback={feedbackHistory.length}
      />

      <QuickActions />
    </div>
  );
}
