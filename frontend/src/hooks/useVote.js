import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCategories, getCategoryBySlug, castVote, getResults } from "../endpoints/api";
import toast from "react-hot-toast";

// Fetch all categories
export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};

// Fetch single category by slug
export const useCategory = (slug) => {
  return useQuery({
    queryKey: ["category", slug],
    queryFn: () => getCategoryBySlug(slug),
    enabled: !!slug,
  });
};

// Fetch results (sorted by votes)
export const useResults = () => {
  return useQuery({
    queryKey: ["results"],
    queryFn: getResults,
    refetchInterval: 30000, // Auto-refetch every 30s for live results
  });
};

// Cast a vote
export const useCastVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: castVote,
    onSuccess: (data) => {
      toast.success(data.message || "Vote cast successfully!");
      // Invalidate to refetch fresh data
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["results"] });
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to cast vote. Try again."
      );
    },
  });
};

// LocalStorage helpers for preventing re-votes
export const hasVotedForCategory = (categoryId) => {
  return localStorage.getItem(`voted_${categoryId}`) === "true";
};

export const markCategoryAsVoted = (categoryId) => {
  localStorage.setItem(`voted_${categoryId}`, "true");
};
