import Common "common";

module {
  public type CartItem = {
    productId : Common.ProductId;
    size : Nat;
    quantity : Nat;
    snapshotPrice : Nat; // price in cents at time of adding
  };
};
