import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { useCartStore } from "../store/cart-store";

export function useAuth() {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    loginStatus,
    identity,
  } = useInternetIdentity();
  const queryClient = useQueryClient();
  const clearCartItems = useCartStore((s) => s.clearItems);

  const handleLogin = () => {
    if (!isAuthenticated) {
      login();
    }
  };

  const handleLogout = () => {
    clear();
    queryClient.clear();
    clearCartItems();
  };

  const principal = identity?.getPrincipal();

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    loginStatus,
    identity,
    principal,
    login: handleLogin,
    logout: handleLogout,
  };
}

// Re-export useActor with createActor pre-bound for convenience
export function useBackendActor() {
  return useActor(createActor);
}
