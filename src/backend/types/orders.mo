import Common "common";
import Cart "cart";

module {
  public type OrderStatus = { #Pending; #Paid; #Failed };

  public type Order = {
    id : Common.OrderId;
    customerPrincipal : Common.UserId;
    items : [Cart.CartItem];
    totalAmount : Nat; // in cents
    status : OrderStatus;
    stripeSessionId : Text;
    createdAt : Common.Timestamp;
  };
};
