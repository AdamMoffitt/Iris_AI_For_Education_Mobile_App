import api from "@/config/axios";
import type { SignInSchema } from "@/schema/public/signIn";
import type { AuthState } from "@/types/auth";
import type { APIResponse } from "@/types/common";

export const signIn = async (payload: SignInSchema) => {
    const response = await api.post<APIResponse<AuthState>>("/auth/v1/login", payload);
    return response.data;
}