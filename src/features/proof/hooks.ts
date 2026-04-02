"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { submitProof } from "@/features/proof/api";

export function useSubmitProof() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: FormData) => submitProof(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["manifestations"] });
    },
  });
}
