import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeedbackCard({ feedback }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{feedback.month}</CardTitle>
        <p className="text-sm text-muted-foreground">
          Given by: {feedback.managerId?.name}
        </p>

        <p className="text-xs text-muted-foreground">
          {feedback.managerId?.designation}
        </p>
      </CardHeader>

      <CardContent className="space-y-3">
        {feedback.parameters.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between">
              <span className="font-medium">{item.parameter}</span>

              <span>{item.score}/5</span>
            </div>

            <p className="text-sm text-muted-foreground">{item.comment}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
