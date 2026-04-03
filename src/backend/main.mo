import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Mobile = Text;

  public type User = {
    id : Nat;
    fullName : Text;
    mobile : Mobile;
    email : ?Text;
    registrationTime : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Persistent storage for users
  let users = Map.empty<Mobile, User>();
  var nextId = 0;

  // User profiles storage
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Constants for time calculations
  let timeNow = Time.now();
  let secondsPerDay = 86400;
  let nanoTimePerDay = secondsPerDay * 1_000_000_000;
  let startOfToday = timeNow - (timeNow % nanoTimePerDay);

  // Check if any admin has been assigned yet (public)
  public query func hasAnyAdmin() : async Bool {
    accessControlState.adminAssigned;
  };

  // First-time admin claim: if no admin exists yet, the caller becomes admin
  public shared ({ caller }) func claimFirstAdmin() : async { #ok; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Anonymous users cannot claim admin.");
    };
    if (accessControlState.adminAssigned) {
      return #err("An admin has already been assigned.");
    };
    accessControlState.userRoles.add(caller, #admin);
    accessControlState.adminAssigned := true;
    #ok;
  };

  // User Registration (Public - no authentication required)
  public func registerUser(fullName : Text, mobile : Mobile, email : ?Text) : async { #ok : User; #err : Text } {
    // Validate mobile number
    if (not validIndianMobile(mobile)) {
      return #err("Invalid mobile number. Must be 10-digit Indian number.");
    };

    // Check if mobile number already exists
    if (users.containsKey(mobile)) {
      return #err("Mobile number already registered.");
    };

    // Create new user
    let newUser : User = {
      id = nextId;
      fullName;
      mobile;
      email;
      registrationTime = Time.now();
    };

    // Store user and increment ID
    users.add(mobile, newUser);
    nextId += 1;

    #ok(newUser);
  };

  // Count total users (public - no authentication required)
  public query func totalUsers() : async Nat {
    users.size();
  };

  // Get caller's user profile (user-level access)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  // Save caller's user profile (user-level access)
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Get any user's profile (own profile or admin viewing any)
  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // Get all users (admin-only)
  public query ({ caller }) func getAllUsers() : async [User] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin-only!");
    };
    users.values().toArray();
  };

  // Get users registered today (admin-only)
  public query ({ caller }) func getTodaysUsers() : async [User] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin-only!");
    };
    let values = users.values();
    let currentTime = Time.now();
    let startOfDay = currentTime - (currentTime % nanoTimePerDay);
    values.filter(func(user) { user.registrationTime >= startOfDay }).toArray();
  };

  // Get today's registration count (admin-only)
  public query ({ caller }) func getTodaysUserCount() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin-only!");
    };
    let currentTime = Time.now();
    let startOfDay = currentTime - (currentTime % nanoTimePerDay);
    users.values().filter(func(user) { user.registrationTime >= startOfDay }).toArray().size();
  };

  // Search users by name or mobile (admin-only)
  public query ({ caller }) func searchUsers(searchText : Text) : async [User] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin-only!");
    };
    let results = List.empty<User>();
    for (user in users.values()) {
      if (user.fullName.contains(#text searchText) or user.mobile.contains(#text searchText)) {
        results.add(user);
      };
    };
    results.toArray();
  };

  // Filter users by date range (admin-only)
  public query ({ caller }) func usersByDateRange(startTime : Int, endTime : Int) : async [User] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin-only!");
    };
    let results = List.empty<User>();
    for (user in users.values()) {
      if (user.registrationTime >= startTime and user.registrationTime <= endTime) {
        results.add(user);
      };
    };
    results.toArray();
  };

  // Helper function to validate 10-digit Indian mobile numbers
  func validIndianMobile(mobile : Mobile) : Bool {
    mobile.size() == 10 and mobile.toArray().all(
      func(char) {
        char >= '0' and char <= '9';
      }
    );
  };
};
