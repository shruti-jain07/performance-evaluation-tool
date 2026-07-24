import { useState, useEffect } from "react";
import { Users, ClipboardCheck } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { getPendingFeedback, getSubmittedFeedback } from "@/api/hr.api";
import { getCompanyEmployees } from "@/api/employee.api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

export default function HRDashboard() {
  const { employee } = useAuth();
  const navigate = useNavigate();
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState([]);
  const [submitted, setSubmitted] = useState([]);
  const [managers, setManagers] = useState([]);
  const [selectedManager, setSelectedManager] = useState("");
  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const employees = await getCompanyEmployees(employee.companyId);

        const managerList = employees.filter((emp) =>
          employees.some((e) => e.managerId?.toString() === emp._id.toString()),
        );

        setManagers(managerList);
      } catch (error) {
        console.log(error);
      }
    };

    if (employee) {
      fetchManagers();
    }
  }, [employee]);
  useEffect(() => {
    const fetchSubmitted = async () => {
      try {
        const data = await getSubmittedFeedback(employee.companyId);

        setSubmitted(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (employee) {
      fetchSubmitted();
    }
  }, [employee]);
  const handleSearch = async () => {
    console.log("Manager:", selectedManager);
    console.log("Month:", month);
    if (!selectedManager || !month) {
      return;
    }
    try {
      setLoading(true);

      const response = await getPendingFeedback(selectedManager, month);

      setPending(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>HR Dashboard</CardTitle>
        </CardHeader>

        <CardContent className="flex gap-4">
          <select
            className="border rounded p-2"
            value={selectedManager}
            onChange={(e) => setSelectedManager(e.target.value)}
          >
            <option value="">Select Manager</option>

            {managers.map((manager) => (
              <option key={manager._id} value={manager._id}>
                {manager.name}
              </option>
            ))}
          </select>
          <Input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />

          <Button onClick={handleSearch} disabled={loading}>
            {loading ? "Checking..." : "Check Pending"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pending Feedback</CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>

                <TableHead>Designation</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {pending.length > 0 ? (
                pending.map((emp) => (
                  <TableRow key={emp._id}>
                    <TableCell>{emp.name}</TableCell>
                    <TableCell>{emp.designation}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan="2"
                    className="text-center text-muted-foreground"
                  >
                    No pending feedback found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Submitted Feedback</CardTitle>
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
              {submitted.length > 0 ? (
                submitted.map((feedback) => (
                  <TableRow key={feedback._id}>
                    <TableCell>{feedback.employeeId?.name}</TableCell>

                    <TableCell>{feedback.month}</TableCell>

                    <TableCell>{feedback.managerId?.name}</TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        onClick={() => navigate(`/hr/feedback/${feedback._id}`)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan="3"
                    className="text-center text-muted-foreground"
                  >
                    No submitted feedback found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
