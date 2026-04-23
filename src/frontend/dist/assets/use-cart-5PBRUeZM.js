import { a as createLucideIcon } from "./log-in-BZI4AmZk.js";
import { d as useQueryClient, e as useAuth, c as useCartStore } from "./index-BRrnniG1.js";
import { d as useActor, e as useMutation, f as useQuery, g as createActor } from "./use-products-Do7ezqcp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function useCart() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useAuth();
  const setItems = useCartStore((s) => s.setItems);
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!actor) return [];
      const items = await actor.getCart();
      setItems(items);
      return items;
    },
    enabled: !!actor && !actorFetching && isAuthenticated
  });
}
function useAddToCart() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      productId,
      size,
      quantity
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.addToCart(productId, size, quantity);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] })
  });
}
function useUpdateCartItem() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      productId,
      size,
      quantity
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.updateCartItem(productId, size, quantity);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] })
  });
}
function useRemoveFromCart() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      productId,
      size
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.removeFromCart(productId, size);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] })
  });
}
export {
  Minus as M,
  Plus as P,
  useCart as a,
  useUpdateCartItem as b,
  useRemoveFromCart as c,
  useAddToCart as u
};
