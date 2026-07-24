import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import { getEmployeeFeedbackHistory } from "@/api/feedback.api";

import FeedbackCard from "@/components/FeedbackCard";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";

export default function FeedbackView() {
  const { employeeId } = useParams();

  const navigate = useNavigate();

  const [feedbackHistory, setFeedbackHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeedback();
  }, [employeeId]);

  const fetchFeedback = async () => {
    try {
      const history = await getEmployeeFeedbackHistory(employeeId);

      setFeedbackHistory(history);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-10 w-40" />

        <Skeleton className="h-72 rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Button variant="ghost" onClick={() => navigate(-1)}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      <div>
        <h1 className="text-3xl font-bold">Feedback History</h1>

        <p className="mt-2 text-muted-foreground">
          Previous monthly performance evaluations.
        </p>
      </div>

      {feedbackHistory.length > 0 ? (
        <div className="space-y-6">
          {feedbackHistory.map((feedback) => (
            <FeedbackCard key={feedback._id} feedback={feedback} />
          ))}
        </div>
      ) : (
        <Card className="rounded-3xl">
          <CardContent className="py-20 text-center">
            <h2 className="text-xl font-semibold">No feedback available</h2>

            <p className="mt-2 text-muted-foreground">
              Feedback has not been submitted yet.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
