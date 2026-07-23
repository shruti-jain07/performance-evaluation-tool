import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TeamList({ employees, onSelect }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Team</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        {employees.map((employee) => (
          <button
            key={employee._id}
            className="border rounded p-3 w-full text-left"
            onClick={() => onSelect(employee)}
          >
            {employee.name}
            <br />

            <span className="text-sm text-muted-foreground">
              {employee.designation}
            </span>
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
