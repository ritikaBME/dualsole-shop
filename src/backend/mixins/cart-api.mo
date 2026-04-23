import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import CartTypes "../types/cart";
import CatalogLib "../lib/catalog";
import CartLib "../lib/cart";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : CatalogLib.ProductMap,
  carts : CartLib.CartStore,
) {

  public shared ({ caller }) func addToCart(
    productId : Common.ProductId,
    size : Nat,
    quantity : Nat,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to add to cart");
    };
    let product = switch (CatalogLib.getById(products, productId)) {
      case (?p) p;
      case null { Runtime.trap("Product not found") };
    };
    CartLib.addItem(carts, caller, productId, size, quantity, product);
  };

  public shared ({ caller }) func updateCartItem(
    productId : Common.ProductId,
    size : Nat,
    quantity : Nat,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update cart");
    };
    CartLib.updateItem(carts, caller, productId, size, quantity);
  };

  public shared ({ caller }) func removeFromCart(
    productId : Common.ProductId,
    size : Nat,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to remove from cart");
    };
    CartLib.removeItem(carts, caller, productId, size);
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to clear cart");
    };
    CartLib.clearCart(carts, caller);
  };

  public query ({ caller }) func getCart() : async [CartTypes.CartItem] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view cart");
    };
    CartLib.getCart(carts, caller);
  };
};
