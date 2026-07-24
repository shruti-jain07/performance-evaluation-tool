import { useNavigate, useLocation } from "react-router-dom";

import { Menu, UserCircle, LogOut, ArrowLeft } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

import useAuth from "@/hooks/useAuth";

export default function AppNavbar({ onMenuClick }) {
  const navigate = useNavigate();

  const location = useLocation();
  const { employee } = useAuth();

  const goBack = () => {
    navigate(-1);
  };
  const logout = () => {
    localStorage.clear();

    navigate("/");
  };

  const goToProfile = () => {
    navigate("/profile");
  };

  return (
    <header
      className="
        sticky
        top-0
        z-50
        h-20
        border-b
        bg-white/80
        backdrop-blur-md
      "
    >
      <div
        className="
          flex
          h-full
          items-center
          justify-between
          px-6
        "
      >
        {/* Left Section */}

        <div
          className="
    flex
    items-center
    gap-3
  "
        >
          <button
            onClick={onMenuClick}
            className="
      transition-all
      duration-300
      hover:scale-115
      cursor-pointer
    "
          >
            <Avatar
              className="
        h-15
        w-15
      "
            >
              <AvatarFallback
                className="
          bg-black
          text-white
          font-bold
          text-base
        "
              >
                PE
              </AvatarFallback>
            </Avatar>
          </button>

          <div>
            <h1
              className="
        text-2xl
        font-semibold
        leading-none
      "
            >
              Performance Evaluation
            </h1>

            <p
              className="
        mt-1
        text-s
        text-muted-foreground
      "
            >
              Feedback Management Platform
            </p>
          </div>
        </div>

        {/* Right Section */}

        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          {/* Me Button */}
          {location.pathname !== "/" && location.pathname !== "/dashboard" && (
            <Button
              variant="outline"
              size="icon"
              onClick={goBack}
              className="rounded-xl h-12 w-12"
            >
              <ArrowLeft size={18} />
            </Button>
          )}
          <Button
            variant="outline"
            onClick={goToProfile}
            className="
              rounded-xl
              h-12
            w-16
            px-2
              gap-2
              transition-all
              duration-300

              hover:bg-black
              hover:text-white
            "
          >
            <UserCircle size={18} />
            Me
          </Button>

          {/* Logout */}

          <Button
            variant="outline"
            size="icon"
            onClick={logout}
            className="
            h-12
            w-12
            px-5
            gap-3
              rounded-xl
              transition-all
              duration-300

              hover:bg-black
              hover:text-white
            "
          >
            <LogOut size={18} />
          </Button>
        </div>
      </div>
    </header>
  );
}
