import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  adminLogin,
  adminGetDashboard,
  adminUpdateVote,
  adminToggleCategory,
} from "../endpoints/api";
import toast from "react-hot-toast";

// Admin login
export const useAdminLogin = () => {
  return useMutation({
    mutationFn: adminLogin,
    onSuccess: (data) => {
      localStorage.setItem("admin_token", data.token);
      toast.success("Welcome, Admin!");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Invalid password");
    },
  });
};

// Admin dashboard
export const useDashboard = () => {
  return useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: adminGetDashboard,
    refetchInterval: 15000, // Refresh every 15s
  });
};

// Update vote count
export const useUpdateVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminUpdateVote,
    onSuccess: (data) => {
      toast.success(data.message || "Vote count updated!");
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["results"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to update vote");
    },
  });
};

// Toggle category on/off
export const useToggleCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminToggleCategory,
    onSuccess: (data) => {
      toast.success(data.message || "Category toggled!");
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to toggle category");
    },
  });
};

// Check admin auth status
export const isAdminAuthenticated = () => {
  return !!localStorage.getItem("admin_token");
};

export const adminLogout = () => {
  localStorage.removeItem("admin_token");
};
