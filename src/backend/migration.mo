import Map "mo:core/Map";
import List "mo:core/List";
import CatalogTypes "types/catalog";
import CartTypes "types/cart";
import OrderTypes "types/orders";
import ProfileTypes "types/profile";
import Common "types/common";

module {
  // ── Old types (as they existed before adding #Y2KSpace) ──────────────────
  type OldTheme = { #GothGhoul; #Cutesy };

  type OldProduct = {
    id : Common.ProductId;
    name : Text;
    theme : OldTheme;
    shoeType : CatalogTypes.ShoeType;
    price : Nat;
    description : Text;
    imageUrls : [Text];
    availableSizes : [Nat];
    inStock : Bool;
  };

  type OldProductMap = Map.Map<Common.ProductId, OldProduct>;

  type OldActor = {
    accessControlState : {
      var adminAssigned : Bool;
      userRoles : Map.Map<Principal, { #admin; #guest; #user }>;
    };
    products : OldProductMap;
    nextProductId : { var value : Nat };
    carts : Map.Map<Common.UserId, List.List<CartTypes.CartItem>>;
    orders : Map.Map<Common.OrderId, OrderTypes.Order>;
    nextOrderId : { var value : Nat };
    stripeConfig : { var value : ?{ allowedCountries : [Text]; secretKey : Text } };
    userProfiles : Map.Map<Common.UserId, ProfileTypes.UserProfile>;
  };

  type NewActor = {
    accessControlState : {
      var adminAssigned : Bool;
      userRoles : Map.Map<Principal, { #admin; #guest; #user }>;
    };
    products : Map.Map<Common.ProductId, CatalogTypes.Product>;
    nextProductId : { var value : Nat };
    carts : Map.Map<Common.UserId, List.List<CartTypes.CartItem>>;
    orders : Map.Map<Common.OrderId, OrderTypes.Order>;
    nextOrderId : { var value : Nat };
    stripeConfig : { var value : ?{ allowedCountries : [Text]; secretKey : Text } };
    userProfiles : Map.Map<Common.UserId, ProfileTypes.UserProfile>;
  };

  public func run(old : OldActor) : NewActor {
    // Migrate products: cast each OldProduct's theme to the new Theme
    // (old values #GothGhoul and #Cutesy are valid in new Theme variant)
    let newProducts = old.products.map<Common.ProductId, OldProduct, CatalogTypes.Product>(
      func(_id, p) {
        let newTheme : CatalogTypes.Theme = switch (p.theme) {
          case (#GothGhoul) { #GothGhoul };
          case (#Cutesy) { #Cutesy };
        };
        {
          p with
          theme = newTheme;
        };
      }
    );

    {
      accessControlState = old.accessControlState;
      products = newProducts;
      nextProductId = old.nextProductId;
      carts = old.carts;
      orders = old.orders;
      nextOrderId = old.nextOrderId;
      stripeConfig = old.stripeConfig;
      userProfiles = old.userProfiles;
    };
  };
};
