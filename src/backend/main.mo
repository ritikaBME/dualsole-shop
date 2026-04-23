import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Types "types/common";
import CatalogTypes "types/catalog";
import CartTypes "types/cart";
import OrderTypes "types/orders";
import CatalogLib "lib/catalog";
import OrdersLib "lib/orders";
import CartLib "lib/cart";
import CatalogMixin "mixins/catalog-api";
import CartMixin "mixins/cart-api";
import OrdersMixin "mixins/orders-api";
import ProfileMixin "mixins/profile-api";
import ProfileTypes "types/profile";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Catalog state
  let products : CatalogLib.ProductMap = Map.empty<Types.ProductId, CatalogTypes.Product>();
  let nextProductId = { var value : Nat = 0 };

  // Cart state
  let carts : CartLib.CartStore = Map.empty<Types.UserId, List.List<CartTypes.CartItem>>();

  // Orders state
  let orders : OrdersLib.OrderStore = Map.empty<Types.OrderId, OrderTypes.Order>();
  let nextOrderId = { var value : Nat = 0 };

  // Stripe config state
  let stripeConfig = { var value : ?Stripe.StripeConfiguration = null };

  // Profile state
  let userProfiles = Map.empty<Types.UserId, ProfileTypes.UserProfile>();

  // Stripe transform — must be declared directly in actor
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Include mixins
  include CatalogMixin(accessControlState, products, nextProductId);
  include CartMixin(accessControlState, products, carts);
  include OrdersMixin(accessControlState, carts, orders, nextOrderId, stripeConfig, transform);
  include ProfileMixin(accessControlState, userProfiles);

  // Stripe functions — must be declared directly in actor (caffeineai linter requirement)
  public query func isStripeConfigured() : async Bool {
    stripeConfig.value != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfig.value := ?config;
  };

  func getStripeConfig() : Stripe.StripeConfiguration {
    switch (stripeConfig.value) {
      case (null) { Runtime.trap("Stripe is not configured") };
      case (?config) { config };
    };
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfig(), caller, items, successUrl, cancelUrl, transform);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfig(), sessionId, transform);
  };
};
