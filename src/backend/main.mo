import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  public type UserProfile = {
    name : Text;
  };

  type ModelSettings = {
    lstmEpochs : Nat;
    batchSize : Nat;
    xgboostMaxDepth : Nat;
    learningRate : Text;
    refreshRate : Nat;
  };

  type ForecastRecord = {
    timestamp : Text;
    actualLoad : Float;
    predictedLoad : Float;
    isPeak : Bool;
  };

  type Alert = {
    id : Nat;
    severity : Text;
    message : Text;
    timestamp : Text;
    acknowledged : Bool;
  };

  type DatasetMetadata = {
    filename : Text;
    rowCount : Nat;
    missingValues : Nat;
    timeRange : Text;
    uploadedAt : Text;
  };

  module Alert {
    public func compare(a1 : Alert, a2 : Alert) : Order.Order {
      Nat.compare(a1.id, a2.id);
    };
  };

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profiles
  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // State
  var modelSettings : ModelSettings = {
    lstmEpochs = 50;
    batchSize = 32;
    xgboostMaxDepth = 6;
    learningRate = "0.01";
    refreshRate = 3600;
  };

  var currentDataset : ?DatasetMetadata = null;
  var simulationMode : Bool = false;
  var nextAlertId = 1;

  let records = List.empty<ForecastRecord>();
  let alerts = Map.empty<Nat, Alert>();

  // Model Settings
  public shared ({ caller }) func updateModelSettings(settings : ModelSettings) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update settings");
    };
    modelSettings := settings;
  };

  public query ({ caller }) func getModelSettings() : async ModelSettings {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view settings");
    };
    modelSettings;
  };

  // Forecast Records
  public shared ({ caller }) func addForecastRecord(record : ForecastRecord) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add forecast records");
    };
    records.add(record);
  };

  public query ({ caller }) func getAllForecastRecords() : async [ForecastRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view forecast records");
    };
    records.toArray();
  };

  public shared ({ caller }) func clearForecastRecords() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can clear records");
    };
    records.clear();
  };

  // Alerts
  public shared ({ caller }) func addAlert(severity : Text, message : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add alerts");
    };
    let id = nextAlertId;
    nextAlertId += 1;

    let alert : Alert = {
      id;
      severity;
      message;
      timestamp = Time.now().toText();
      acknowledged = false;
    };
    alerts.add(id, alert);
    id;
  };

  public shared ({ caller }) func acknowledgeAlert(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can acknowledge alerts");
    };
    switch (alerts.get(id)) {
      case (null) { Runtime.trap("Alert not found") };
      case (?alert) {
        let newAlert = { alert with acknowledged = true };
        alerts.add(id, newAlert);
      };
    };
  };

  public query ({ caller }) func getAllAlerts() : async [Alert] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view alerts");
    };
    alerts.values().toArray().sort();
  };

  // Dataset Metadata
  public shared ({ caller }) func setDatasetMetadata(metadata : DatasetMetadata) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set dataset metadata");
    };
    currentDataset := ?metadata;
  };

  public query ({ caller }) func getDatasetMetadata() : async ?DatasetMetadata {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view dataset metadata");
    };
    currentDataset;
  };

  // Simulation Mode
  public shared ({ caller }) func setSimulationMode(mode : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can set simulation mode");
    };
    simulationMode := mode;
  };

  public query ({ caller }) func getSimulationMode() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view simulation mode");
    };
    simulationMode;
  };
};
