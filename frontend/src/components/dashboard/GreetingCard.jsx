import useAuth from "@/hooks/useAuth";

export default function GreetingCard() {
  const { employee } = useAuth();

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  }

  const month = new Date().toLocaleString("default", {
    month: "long",
  });

  const year = new Date().getFullYear();

  return (
    <div
      className="
        rounded-3xl
        border
        bg-white
        p-8
        shadow-sm
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{greeting} 👋</p>

          <h1 className="mt-2 text-3xl font-bold">
            Welcome back, {employee?.name}
          </h1>

          <p className="mt-3 text-muted-foreground">
            Here's what's happening with your team today.
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-muted-foreground">Performance Cycle</p>

          <h2 className="mt-2 text-2xl font-semibold">
            {month} {year}
          </h2>
        </div>
      </div>
    </div>
  );
}
