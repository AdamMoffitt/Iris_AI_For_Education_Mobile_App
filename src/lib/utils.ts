import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { AxiosError } from "axios";
import { ZodError } from "zod";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    return (
      error.response?.data.message ||
      `API request failed with status ${error.response?.status}`
    );
  }

  if (error instanceof ZodError) {
    return error.issues[0].message || "A validation error occurred";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
};
