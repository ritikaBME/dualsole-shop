import Common "common";

module {
  public type Theme = { #GothGhoul; #Cutesy; #Y2KSpace };
  public type ShoeType = { #Heel; #Flat };

  public type Product = {
    id : Common.ProductId;
    name : Text;
    theme : Theme;
    shoeType : ShoeType;
    price : Nat; // in cents
    description : Text;
    imageUrls : [Text];
    availableSizes : [Nat];
    inStock : Bool;
  };
};
