"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createManifestation,
  deleteManifestation,
  getManifestationById,
  getManifestations,
  getTrendingManifestations,
  toggleBookmark,
  type ManifestationFilters,
} from "@/features/manifestation/api";
import type { Manifestation } from "@/types/domain";
import type { ManifestationValues } from "@/lib/validators/manifestation";

export function useManifestations(filters: ManifestationFilters = {}) {
  return useQuery({
    queryKey: ["manifestations", filters],
    queryFn: () => getManifestations(filters),
  });
}

export function useTrendingManifestations() {
  return useQuery({
    queryKey: ["manifestations", "trending"],
    queryFn: getTrendingManifestations,
  });
}

export function useManifestation(id: string) {
  return useQuery({
    queryKey: ["manifestations", id],
    queryFn: () => getManifestationById(id),
    enabled: Boolean(id),
  });
}

export function useCreateManifestation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ManifestationValues) => createManifestation(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["manifestations"] });
    },
  });
}

export function useDeleteManifestation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteManifestation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["manifestations"] });
    },
  });
}

export function useToggleBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => toggleBookmark(id),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: ["manifestations"] });

      const previous = queryClient.getQueriesData<{ data: Manifestation[] }>({ queryKey: ["manifestations"] });
      previous.forEach(([key, value]) => {
        if (!value) return;
        queryClient.setQueryData(key, {
          ...value,
          data: value.data.map((item) =>
            item.id === id
              ? {
                  ...item,
                  bookmarked: !item.bookmarked,
                }
              : item,
          ),
        });
      });

      return { previous };
    },
    onError: (_error, _id, context) => {
      context?.previous.forEach(([key, value]) => {
        queryClient.setQueryData(key, value);
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["manifestations"] });
    },
  });
}
