import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import CatalogTypes "../types/catalog";
import CatalogLib "../lib/catalog";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : CatalogLib.ProductMap,
  nextProductId : { var value : Nat },
) {

  public shared ({ caller }) func addProduct(
    name : Text,
    theme : CatalogTypes.Theme,
    shoeType : CatalogTypes.ShoeType,
    price : Nat,
    description : Text,
    imageUrls : [Text],
    availableSizes : [Nat],
    inStock : Bool,
  ) : async Common.ProductId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    let id = nextProductId.value;
    nextProductId.value += 1;
    let product : CatalogTypes.Product = {
      id;
      name;
      theme;
      shoeType;
      price;
      description;
      imageUrls;
      availableSizes;
      inStock;
    };
    ignore CatalogLib.addProduct(products, id, product);
    id;
  };

  public shared ({ caller }) func updateProduct(product : CatalogTypes.Product) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    CatalogLib.updateProduct(products, product);
  };

  public query func listProducts() : async [CatalogTypes.Product] {
    CatalogLib.listAll(products);
  };

  public query func listProductsByTheme(theme : CatalogTypes.Theme) : async [CatalogTypes.Product] {
    CatalogLib.listByTheme(products, theme);
  };

  public query func getProduct(id : Common.ProductId) : async ?CatalogTypes.Product {
    CatalogLib.getById(products, id);
  };
};
