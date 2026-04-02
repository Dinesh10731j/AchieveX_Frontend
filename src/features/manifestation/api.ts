import { api } from "@/lib/api/axios";
import { buildQuery } from "@/lib/utils/query";
import type { ApiListResponse, ApiResponse } from "@/types/api";
import type { Manifestation } from "@/types/domain";
import type { ManifestationValues } from "@/lib/validators/manifestation";
import { addBookmark, removeBookmark } from "@/features/user/api";

export type ManifestationFilters = {
  q?: string;
  category?: string;
  status?: "active" | "completed";
};

export async function getManifestations(filters: ManifestationFilters = {}) {
  const { data } = await api.get<ApiListResponse<Manifestation>>(`/manifestations${buildQuery(filters)}`);
  return data;
}

export async function getTrendingManifestations() {
  const { data } = await api.get<ApiListResponse<Manifestation>>("/manifestations/trending");
  return data;
}

export async function getManifestationById(id: string) {
  const { data } = await api.get<ApiResponse<Manifestation>>(`/manifestations/${id}`);
  return data.data;
}

export async function createManifestation(payload: ManifestationValues) {
  const { data } = await api.post<ApiResponse<Manifestation>>("/manifestations", payload);
  return data.data;
}

export async function updateManifestation(id: string, payload: Partial<ManifestationValues>) {
  const { data } = await api.patch<ApiResponse<Manifestation>>(`/manifestations/${id}`, payload);
  return data.data;
}

export async function deleteManifestation(id: string) {
  await api.delete(`/manifestations/${id}`);
}

export async function toggleBookmark(id: string, bookmarked = false) {
  return bookmarked ? removeBookmark(id) : addBookmark(id);
}
