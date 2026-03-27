import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type Lead = {
    name : Text;
    phone : Text;
    business : Text;
    message : Text;
  };

  let leads = List.empty<Lead>();

  public shared ({ caller }) func submitLead(name : Text, phone : Text, business : Text, message : Text) : async () {
    let lead : Lead = {
      name;
      phone;
      business;
      message;
    };
    leads.add(lead);
  };

  public query ({ caller }) func getLeads(secretAdminCode : Text) : async [Lead] {
    if (secretAdminCode != "roofingIs2024") { Runtime.trap("Wrong admin code") };
    leads.toArray();
  };
};
