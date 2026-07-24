import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuth from "@/hooks/useAuth";
import api from "@/api/axios";
import { Star, Loader2 } from "lucide-react";

import { submitFeedback } from "@/api/feedback.api";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";

import { Button } from "@/components/ui/button";

import { Textarea } from "@/components/ui/textarea";

import { Alert, AlertDescription } from "@/components/ui/alert";

const parameters = [
  "Ownership",
  "Communication",
  "Quality of Work",
  "Teamwork",
  "Problem Solving",
];

export default function FeedbackForm() {
  const navigate = useNavigate();
  const { employee: manager } = useAuth();
  const { employeeId } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await api.get(`/employees/${employeeId}`);

        setEmployee(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchEmployee();
  }, [employeeId]);

  console.log("FeedbackForm props:", {
    employee,
    manager,
  });

  const initialState = parameters.map((parameter) => ({
    parameter,
    score: 0,
    comment: "",
  }));

  const [feedback, setFeedback] = useState(initialState);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [success, setSuccess] = useState(false);

  const updateScore = (index, score) => {
    const updated = [...feedback];

    updated[index].score = score;

    setFeedback(updated);
  };

  const updateComment = (index, value) => {
    const updated = [...feedback];

    updated[index].comment = value;

    setFeedback(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("SUBMIT CLICKED");

    console.log({
      employee,
      manager,
      feedback,
    });
    setLoading(true);

    setMessage("");

    setSuccess(false);

    try {
      await submitFeedback({
        companyId: employee.companyId,

        managerId: manager._id,

        employeeId: employee._id,

        month: new Date().toISOString().slice(0, 7),

        parameters: feedback.map((item) => ({
          parameter: item.parameter,
          score: Number(item.score),
          comment: item.comment,
        })),
      });

      setSuccess(true);

      setMessage("Feedback submitted successfully.");

      setTimeout(() => {
        navigate("/team");
      }, 7000);
    } catch (error) {
      setSuccess(false);

      setMessage(error.response?.data?.message || "Unable to submit feedback.");
    } finally {
      setLoading(false);
    }
  };
  if (!employee || !manager) {
    return <div className="p-10 text-center">Loading...</div>;
  }
  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-2xl">Monthly Evaluation</CardTitle>

        <CardDescription>
          Rate all five performance parameters and provide meaningful feedback.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-8">
          {message && (
            <Alert variant={success ? "default" : "destructive"}>
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          {feedback.map((item, index) => (
            <Card
              key={item.parameter}
              className="
                rounded-2xl
                border
                transition-all
                duration-300
                hover:shadow-md
              "
            >
              <CardContent className="space-y-5 p-6">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">
                    {item.parameter}
                  </Label>

                  <span className="text-sm text-muted-foreground">
                    {item.score > 0 ? `${item.score} / 5` : "Not Rated"}
                  </span>
                </div>

                {/* Star Rating */}

                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => updateScore(index, star)}
                      className="
                        transition-transform
                        duration-200
                        hover:scale-110
                      "
                    >
                      <Star
                        className={`h-7 w-7 transition-colors

                          ${
                            star <= item.score
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }

                        `}
                      />
                    </button>
                  ))}
                </div>

                {/* Comment */}

                <div className="space-y-2">
                  <Label>Comments</Label>

                  <Textarea
                    rows={4}
                    required
                    placeholder={`Write your feedback about ${item.parameter.toLowerCase()}...`}
                    value={item.comment}
                    onChange={(e) => updateComment(index, e.target.value)}
                    className="
                      resize-none
                      rounded-xl
                    "
                  />
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Submit */}

          <div
            className="
              sticky
              bottom-0
              bg-background
              pt-2
            "
          >
            <Button
              type="submit"
              disabled={
                loading ||
                feedback.some(
                  (item) => item.score === 0 || item.comment.trim() === "",
                )
              }
              className="
                h-12
                w-full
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
              {loading ? (
                <>
                  <Loader2
                    className="
                      mr-2
                      h-4
                      w-4
                      animate-spin
                    "
                  />
                  Submitting...
                </>
              ) : (
                "Submit Feedback"
              )}
            </Button>
          </div>
        </CardContent>
      </form>
    </Card>
  );
}
