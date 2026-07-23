import { useEffect, useState } from "react";

import useAuth from "@/hooks/useAuth";

import { getTeamMembers } from "@/api/employee.api";
import { getEmployeeFeedbackHistory } from "@/api/feedback.api";

import TeamList from "@/components/TeamList";
import FeedbackCard from "@/components/FeedbackCard";
import FeedbackForm from "@/components/FeedbackForm";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EmployeeDashboard() {
  const { employee } = useAuth();

  const [feedbackHistory, setFeedbackHistory] = useState([]);

  const [teamMembers, setTeamMembers] = useState([]);

  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Fetch feedback history
  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const response = await getEmployeeFeedbackHistory(employee._id);

        setFeedbackHistory(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    if (employee) {
      fetchFeedback();
    }
  }, [employee]);

  // Fetch team members
  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await getTeamMembers(employee._id);

        setTeamMembers(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    if (employee) {
      fetchTeam();
    }
  }, [employee]);

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Employee Profile</CardTitle>
        </CardHeader>

        <CardContent>
          <p>Name: {employee.name}</p>

          <p>Designation: {employee.designation}</p>

          <p>Role: {employee.role}</p>
        </CardContent>
      </Card>

      {teamMembers.length > 0 && (
        <TeamList employees={teamMembers} onSelect={setSelectedEmployee} />
      )}

      {selectedEmployee && (
        <FeedbackForm employee={selectedEmployee} manager={employee} />
      )}

      <div>
        <h2 className="text-xl font-semibold mb-4">Feedback History</h2>

        <div className="space-y-4">
          {feedbackHistory.length > 0 ? (
            feedbackHistory.map((feedback) => (
              <FeedbackCard key={feedback._id} feedback={feedback} />
            ))
          ) : (
            <p>No feedback available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
