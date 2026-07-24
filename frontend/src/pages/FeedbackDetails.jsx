import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getFeedbackById } from "@/api/feedback.api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeedbackDetails() {
  const { feedbackId } = useParams();

  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const data = await getFeedbackById(feedbackId);

        setFeedback(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchFeedback();
  }, [feedbackId]);

  if (!feedback) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Feedback Details</CardTitle>
        </CardHeader>

        <CardContent className="space-y-2">
          <p>
            Employee:
            <b className="ml-2">{feedback.employeeId?.name}</b>
          </p>

          <p>
            Reviewed By:
            <b className="ml-2">{feedback.managerId?.name}</b>
          </p>

          <p>
            Month:
            <b className="ml-2">{feedback.month}</b>
          </p>
        </CardContent>
      </Card>

      {feedback.parameters.map((item) => (
        <Card key={item.parameter}>
          <CardContent className="p-5 space-y-2">
            <div className="flex justify-between">
              <h3 className="font-semibold">{item.parameter}</h3>

              <span>{item.score}/5</span>
            </div>

            <p className="text-muted-foreground">{item.comment}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
