import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "@/hooks/useAuth";

import { getSubmittedFeedback } from "@/api/hr.api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

export default function SubmittedFeedbacks() {
  const { employee } = useAuth();
  const navigate = useNavigate();
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const data = await getSubmittedFeedback(employee.companyId);

        setFeedbacks(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (employee) {
      fetchFeedback();
    }
  }, [employee]);

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Submitted Feedbacks</CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>

                <TableHead>Month</TableHead>

                <TableHead>Given By</TableHead>

                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {feedbacks.map((feedback) => (
                <TableRow key={feedback._id}>
                  <TableCell>{feedback.employeeId.name}</TableCell>

                  <TableCell>{feedback.month}</TableCell>

                  <TableCell>{feedback.managerId.name}</TableCell>

                  <TableCell>
                    <Button
                      onClick={() => navigate(`/hr/feedback/${feedback._id}`)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
