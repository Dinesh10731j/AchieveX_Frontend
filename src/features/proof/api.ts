import { api } from "@/lib/api/axios";
import type { ApiResponse } from "@/types/api";
import type { Proof } from "@/types/domain";

export async function submitProof(formData: FormData) {
  const { data } = await api.post<ApiResponse<Proof>>("/proofs", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data.data;
}
