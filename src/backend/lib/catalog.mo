import Map "mo:core/Map";
import Common "../types/common";
import CatalogTypes "../types/catalog";

module {
  public type ProductMap = Map.Map<Common.ProductId, CatalogTypes.Product>;

  // Returns the new product id used
  public func addProduct(products : ProductMap, nextId : Nat, product : CatalogTypes.Product) : Nat {
    let id = nextId;
    let withId : CatalogTypes.Product = { product with id };
    products.add(id, withId);
    id;
  };

  public func updateProduct(products : ProductMap, product : CatalogTypes.Product) : () {
    products.add(product.id, product);
  };

  public func listAll(products : ProductMap) : [CatalogTypes.Product] {
    products.values().toArray();
  };

  public func listByTheme(products : ProductMap, theme : CatalogTypes.Theme) : [CatalogTypes.Product] {
    products.values().filter(func(p) { p.theme == theme }).toArray();
  };

  public func getById(products : ProductMap, id : Common.ProductId) : ?CatalogTypes.Product {
    products.get(id);
  };
};
