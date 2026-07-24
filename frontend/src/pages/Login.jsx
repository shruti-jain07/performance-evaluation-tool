import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Mail, Lock, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

import { login as loginApi } from "@/api/auth.api";

import useAuth from "@/hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      setError("");

      const response = await loginApi(formData);

      const { token, employee } = response.data;

      login(token, employee);

      if (employee.role === "HR") {
        navigate("/hr");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-muted/40
        p-6
      "
    >
      <div
        className="
          w-full
          max-w-6xl
          overflow-hidden
          rounded-3xl
          bg-white
          shadow-2xl
          border
        "
      >
        {/* Header */}

        <div
          className="
            flex
            items-center
            gap-3
            px-8
            py-6
          "
        >
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              bg-black
              text-white
              font-bold
              text-lg
            "
          >
            PE
          </div>

          <div>
            <h1
              className="
                text-xl
                font-bold
              "
            >
              Performance Evaluation
            </h1>

            <p
              className="
                text-sm
                text-muted-foreground
              "
            >
              Feedback management platform
            </p>
          </div>
        </div>

        {/* Split Content */}

        <div
          className="
            flex
            min-h-[560px]
          "
        >
          {/* Left Side */}

          <div
            className="
              hidden
              md:flex
              w-1/2
              bg-black
              text-white
              items-center
              justify-center
              p-12
              rounded-r-[30px]
            "
          >
            <div
              className="
                rotate-[-5deg]
                transition-transform
                duration-500
                hover:rotate-0
              "
            >
              <h2
                className="
                  text-6xl
                  font-bold
                  leading-tight
                "
              >
                Welcome
                <br />
                back
              </h2>

              <p
                className="
                  mt-8
                  text-xl
                  text-gray-300
                "
              >
                Monthly feedback
                <br />
                management platform
              </p>

              <p
                className="
                  mt-4
                  text-sm
                  text-gray-400
                "
              >
                Empower teams through meaningful feedback
              </p>
            </div>
          </div>

          {/* Right Side */}

          <div
            className="
              w-full
              md:w-1/2
              flex
              items-center
              justify-center
              p-10
            "
          >
            <div
              className="
                w-full
                max-w-md
              "
            >
              <h2
                className="
                  text-3xl
                  font-bold
                "
              >
                Login
              </h2>

              <p
                className="
                  mt-2
                  text-muted-foreground
                "
              >
                Access your performance workspace
              </p>

              <form
                onSubmit={handleSubmit}
                className="
                  mt-8
                  space-y-6
                "
              >
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* Email */}

                <div
                  className="
                    space-y-2
                  "
                >
                  <Label>Email</Label>

                  <div
                    className="
                      relative
                    "
                  >
                    <Mail
                      className="
                        absolute
                        left-3
                        top-3
                        h-5
                        w-5
                        text-muted-foreground
                      "
                    />

                    <Input
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      className="
                        h-11
                        pl-10
                      "
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Password */}

                <div
                  className="
                    space-y-2
                  "
                >
                  <Label>Password</Label>

                  <div
                    className="
                      relative
                    "
                  >
                    <Lock
                      className="
                        absolute
                        left-3
                        top-3
                        h-5
                        w-5
                        text-muted-foreground
                      "
                    />

                    <Input
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      className="
                        h-11
                        pl-10
                      "
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Login Button */}

                <Button
                  disabled={loading}
                  className="
                    h-11
                    w-full
                    bg-black
                    text-white
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-black
                    hover:border
                    hover:border-black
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
                      Logging in
                    </>
                  ) : (
                    "Login"
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
