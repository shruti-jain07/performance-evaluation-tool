import useAuth from "@/hooks/useAuth";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Profile() {
  const { employee } = useAuth();

  return (
    <div className="flex justify-center p-8">
      <Card className="w-full max-w-2xl rounded-3xl shadow-md">
        <CardHeader className="border-b pb-6">
          <CardTitle className="text-2xl font-bold">My Profile</CardTitle>

          <p className="text-sm text-muted-foreground">
            Your account information
          </p>
        </CardHeader>

        <CardContent className="space-y-5 pt-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-2xl font-bold text-white">
              {employee?.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2 className="text-xl font-semibold">{employee?.name}</h2>

              <p className="text-muted-foreground">{employee?.designation}</p>
            </div>
          </div>

          <div className="grid gap-4 rounded-2xl border p-5 md:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{employee?.email}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium">{employee?.role}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Designation</p>
              <p className="font-medium">{employee?.designation}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
