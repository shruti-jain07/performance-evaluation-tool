import { useState } from "react";

import { submitFeedback } from "@/api/feedback.api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const parameters = [
  "Ownership",
  "Communication",
  "Quality of Work",
  "Teamwork",
  "Problem Solving",
];

export default function FeedbackForm({ employee, manager }) {
  const initialState = parameters.map((parameter) => ({
    parameter,
    score: "",
    comment: "",
  }));

  const [feedback, setFeedback] = useState(initialState);

  const [message, setMessage] = useState("");

  const handleChange = (index, field, value) => {
    const updated = [...feedback];

    updated[index][field] = value;

    setFeedback(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await submitFeedback({
        companyId: employee.companyId,

        managerId: manager._id,

        employeeId: employee._id,

        month: new Date().toISOString().slice(0, 7),

        parameters: feedback.map((item) => ({
          ...item,
          score: Number(item.score),
        })),
      });

      setMessage("Feedback submitted successfully");
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Give Feedback to {employee.name}</CardTitle>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {feedback.map((item, index) => (
            <div key={item.parameter} className="space-y-2">
              <Label>{item.parameter}</Label>

              <Input
                type="number"
                min="1"
                max="5"
                placeholder="Score 1-5"
                value={item.score}
                onChange={(e) => handleChange(index, "score", e.target.value)}
                required
              />

              <Textarea
                placeholder="Reason for score"
                value={item.comment}
                onChange={(e) => handleChange(index, "comment", e.target.value)}
                required
              />
            </div>
          ))}

          <Button type="submit">Submit Feedback</Button>

          {message && <p>{message}</p>}
        </CardContent>
      </form>
    </Card>
  );
}
