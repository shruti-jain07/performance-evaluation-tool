import { useEffect, useState } from "react";

import useAuth from "@/hooks/useAuth";

import { getEmployeeFeedbackHistory } from "@/api/feedback.api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeedbackHistory() {
  const { employee } = useAuth();

  const [feedbackHistory, setFeedbackHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getEmployeeFeedbackHistory(employee._id);

        setFeedbackHistory(history);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    if (employee) {
      fetchHistory();
    }
  }, [employee]);

  if (loading) {
    return <div className="p-6 text-center">Loading feedback history...</div>;
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">Feedback History</h1>

      {feedbackHistory.length === 0 ? (
        <Card className="rounded-3xl">
          <CardContent className="p-10 text-center text-muted-foreground">
            No feedback received yet.
          </CardContent>
        </Card>
      ) : (
        feedbackHistory.map((feedback) => (
          <Card key={feedback._id} className="rounded-3xl">
            <CardHeader>
              <CardTitle className="flex justify-between">
                <span>{feedback.month}</span>

                <span className="text-sm font-normal text-muted-foreground">
                  Given by: {feedback.managerId?.name || "Unknown"}
                </span>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-5">
              {feedback.parameters.map((item) => (
                <div
                  key={item.parameter}
                  className="
                    rounded-xl
                    border
                    p-4
                  "
                >
                  <div className="flex justify-between">
                    <h3 className="font-semibold">{item.parameter}</h3>

                    <span>{item.score}/5</span>
                  </div>

                  <p
                    className="
                    mt-2
                    text-sm
                    text-muted-foreground
                  "
                  >
                    {item.comment}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
