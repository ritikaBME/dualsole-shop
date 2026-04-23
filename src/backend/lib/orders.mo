import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import CartTypes "../types/cart";
import OrderTypes "../types/orders";

module {
  public type OrderStore = Map.Map<Common.OrderId, OrderTypes.Order>;

  public func createOrder(
    orders : OrderStore,
    nextId : Nat,
    caller : Common.UserId,
    items : [CartTypes.CartItem],
    totalAmount : Nat,
    stripeSessionId : Text,
  ) : Common.OrderId {
    let id = nextId;
    let order : OrderTypes.Order = {
      id;
      customerPrincipal = caller;
      items;
      totalAmount;
      status = #Pending;
      stripeSessionId;
      createdAt = Time.now();
    };
    orders.add(id, order);
    id;
  };

  public func updateStatus(
    orders : OrderStore,
    orderId : Common.OrderId,
    status : OrderTypes.OrderStatus,
  ) : () {
    switch (orders.get(orderId)) {
      case null {};
      case (?order) {
        orders.add(orderId, { order with status });
      };
    };
  };

  public func listForCustomer(
    orders : OrderStore,
    caller : Common.UserId,
  ) : [OrderTypes.Order] {
    orders.values().filter(func(o : OrderTypes.Order) : Bool {
      o.customerPrincipal == caller
    }).toArray();
  };

  public func getByStripeSession(
    orders : OrderStore,
    sessionId : Text,
  ) : ?OrderTypes.Order {
    orders.values().find(func(o : OrderTypes.Order) : Bool { o.stripeSessionId == sessionId });
  };
};
