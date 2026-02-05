import api from "@/config/axios";
import type { SignUpSchema } from "@/schema/public/signUp";
import type { AuthState } from "@/types/auth";
import type { APIResponse } from "@/types/common";

export const signUp = async (payload: SignUpSchema) => {
  // Omit confirm_password from payload
  const { confirm_password, ...signUpPayload } = payload;
  const response = await api.post<APIResponse<AuthState>>(
    "/user/v1/create-individual-account",
    signUpPayload
  );
  return response.data;
};
