import Common "common";

module {
  public type UserProfile = {
    displayName : Text;
    email : Text;
    registeredAt : Common.Timestamp;
  };
};
