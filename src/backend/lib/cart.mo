import Map "mo:core/Map";
import List "mo:core/List";
import Common "../types/common";
import CartTypes "../types/cart";
import CatalogTypes "../types/catalog";

module {
  public type CartStore = Map.Map<Common.UserId, List.List<CartTypes.CartItem>>;

  func getOrCreateList(carts : CartStore, caller : Common.UserId) : List.List<CartTypes.CartItem> {
    switch (carts.get(caller)) {
      case (?list) list;
      case null {
        let list = List.empty<CartTypes.CartItem>();
        carts.add(caller, list);
        list;
      };
    };
  };

  public func addItem(
    carts : CartStore,
    caller : Common.UserId,
    productId : Common.ProductId,
    size : Nat,
    quantity : Nat,
    product : CatalogTypes.Product,
  ) : () {
    let list = getOrCreateList(carts, caller);
    // If the same product+size already exists, update quantity
    let existing = list.find(func(item : CartTypes.CartItem) : Bool { item.productId == productId and item.size == size });
    switch (existing) {
      case (?_item) {
        list.mapInPlace(func(i : CartTypes.CartItem) : CartTypes.CartItem {
          if (i.productId == productId and i.size == size) {
            { i with quantity = i.quantity + quantity };
          } else { i };
        });
      };
      case null {
        list.add({
          productId;
          size;
          quantity;
          snapshotPrice = product.price;
        });
      };
    };
  };

  public func updateItem(
    carts : CartStore,
    caller : Common.UserId,
    productId : Common.ProductId,
    size : Nat,
    quantity : Nat,
  ) : () {
    switch (carts.get(caller)) {
      case null {};
      case (?list) {
        list.mapInPlace(func(item : CartTypes.CartItem) : CartTypes.CartItem {
          if (item.productId == productId and item.size == size) {
            { item with quantity };
          } else { item };
        });
      };
    };
  };

  public func removeItem(
    carts : CartStore,
    caller : Common.UserId,
    productId : Common.ProductId,
    size : Nat,
  ) : () {
    switch (carts.get(caller)) {
      case null {};
      case (?list) {
        let filtered = list.filter(func(item : CartTypes.CartItem) : Bool {
          not (item.productId == productId and item.size == size)
        });
        carts.add(caller, filtered);
      };
    };
  };

  public func clearCart(carts : CartStore, caller : Common.UserId) : () {
    switch (carts.get(caller)) {
      case null {};
      case (?list) { list.clear() };
    };
  };

  public func getCart(carts : CartStore, caller : Common.UserId) : [CartTypes.CartItem] {
    switch (carts.get(caller)) {
      case null { [] };
      case (?list) { list.toArray() };
    };
  };
};
