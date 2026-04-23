import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CartItem } from "../backend.d";
import { useCartStore } from "../store/cart-store";
import { useAuth } from "./use-auth";

export function useCart() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useAuth();
  const setItems = useCartStore((s) => s.setItems);

  return useQuery<CartItem[]>({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!actor) return [];
      const items = await actor.getCart();
      setItems(items);
      return items;
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
  });
}

export function useAddToCart() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      productId,
      size,
      quantity,
    }: {
      productId: bigint;
      size: bigint;
      quantity: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.addToCart(productId, size, quantity);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useUpdateCartItem() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      productId,
      size,
      quantity,
    }: {
      productId: bigint;
      size: bigint;
      quantity: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.updateCartItem(productId, size, quantity);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useRemoveFromCart() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      productId,
      size,
    }: {
      productId: bigint;
      size: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.removeFromCart(productId, size);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useClearCart() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not available");
      await actor.clearCart();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}
