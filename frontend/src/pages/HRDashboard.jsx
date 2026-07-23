import { useState, useEffect } from "react";

import useAuth from "@/hooks/useAuth";

import { getPendingFeedback } from "@/api/hr.api";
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

  const [month, setMonth] = useState("");

  const [pending, setPending] = useState([]);
  const [managers, setManagers] = useState([]);
  const [selectedManager, setSelectedManager] = useState("");
  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const response = await getCompanyEmployees(employee.companyId);

        const employees = response.data;

        // employees who have team members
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

  const handleSearch = async () => {
    console.log("Manager:", selectedManager);
    console.log("Month:", month);
    if (!selectedManager || !month) {
      return;
    }
    try {
      const response = await getPendingFeedback(selectedManager, month);
      console.log(response);

      setPending(response.data);
    } catch (error) {
      console.log(error);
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

          <Button onClick={handleSearch}>Check Pending</Button>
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
              {pending.map((emp) => (
                <TableRow key={emp._id}>
                  <TableCell>{emp.name}</TableCell>

                  <TableCell>{emp.designation}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
