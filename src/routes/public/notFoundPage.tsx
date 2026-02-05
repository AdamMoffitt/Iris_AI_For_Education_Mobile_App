"use client";

import { useNavigate, useRouteError } from "react-router-dom";
import { AlertCircle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PUBLIC_PATHS } from "@/config/path";

export const NotFoundPage = () => {
  const navigate = useNavigate();
  const error = useRouteError();

  const isError = error instanceof Error;
  const errorMessage = isError
    ? error.message
    : "The page you're looking for doesn't exist.";

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Error Icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="relative bg-primary/5 p-6 rounded-full">
              <AlertCircle
                className="w-20 h-20 sm:w-24 sm:h-24 text-primary"
                strokeWidth={1.5}
              />
            </div>
          </div>
        </div>

        {/* Error Code */}
        <div className="space-y-2">
          <h1>404</h1>
          <h2>Page Not Found</h2>
        </div>

        {/* Error Message */}
        <p>{errorMessage}</p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4">
          <Button onClick={() => navigate(PUBLIC_PATHS.HOME)}>
            <Home className="w-5 h-5" />
            {"Back to Home"}
          </Button>

          <Button onClick={() => navigate(-1)} variant="secondary">
            {"Go Back"}
          </Button>
        </div>

        {/* Additional Help Text */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            {"If you believe this is a mistake, please "}
            <a href="mailto:support@example.com">{"contact support"}</a>
            {"."}
          </p>
        </div>
      </div>
    </div>
  );
};
