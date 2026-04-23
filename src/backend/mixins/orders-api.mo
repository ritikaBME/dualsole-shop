import Runtime "mo:core/Runtime";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import CartTypes "../types/cart";
import OrderTypes "../types/orders";
import CartLib "../lib/cart";
import OrdersLib "../lib/orders";

mixin (
  accessControlState : AccessControl.AccessControlState,
  carts : CartLib.CartStore,
  orders : OrdersLib.OrderStore,
  nextOrderId : { var value : Nat },
  stripeConfig : { var value : ?Stripe.StripeConfiguration },
  transformFn : OutCall.Transform,
) {

  public shared ({ caller }) func checkout(successUrl : Text, cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to checkout");
    };
    let config = switch (stripeConfig.value) {
      case null { Runtime.trap("Stripe is not configured") };
      case (?c) c;
    };
    let cartItems = CartLib.getCart(carts, caller);
    if (cartItems.size() == 0) {
      Runtime.trap("Cart is empty");
    };
    let shoppingItems : [Stripe.ShoppingItem] = cartItems.map(func(item : CartTypes.CartItem) : Stripe.ShoppingItem {
      {
        currency = "usd";
        productName = "Shoe (size " # item.size.toText() # ")";
        productDescription = "Product ID: " # item.productId.toText();
        priceInCents = item.snapshotPrice;
        quantity = item.quantity;
      }
    });
    await Stripe.createCheckoutSession(config, caller, shoppingItems, successUrl, cancelUrl, transformFn);
  };

  public shared ({ caller }) func confirmPayment(stripeSessionId : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to confirm payment");
    };
    let cartItems = CartLib.getCart(carts, caller);
    var totalAmount : Nat = 0;
    for (item in cartItems.values()) {
      totalAmount += item.snapshotPrice * item.quantity;
    };
    let orderId = OrdersLib.createOrder(orders, nextOrderId.value, caller, cartItems, totalAmount, stripeSessionId);
    nextOrderId.value += 1;
    OrdersLib.updateStatus(orders, orderId, #Paid);
    CartLib.clearCart(carts, caller);
  };

  public query ({ caller }) func listMyOrders() : async [OrderTypes.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view orders");
    };
    OrdersLib.listForCustomer(orders, caller);
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Common.OrderId, status : OrderTypes.OrderStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    OrdersLib.updateStatus(orders, orderId, status);
  };
};
