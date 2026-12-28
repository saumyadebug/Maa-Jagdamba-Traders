import { ROLES, ROLE_BLURB, ROLE_HOME, ROLE_LABELS, isRole, type Role } from "./roles";

describe("roles", () => {
  it("defines exactly customer, staff and owner", () => {
    expect(ROLES).toEqual(["customer", "staff", "owner"]);
  });

  it("sends staff and owner to the shared management area", () => {
    expect(ROLE_HOME.customer).toBe("/customer");
    expect(ROLE_HOME.staff).toBe("/staff");
    expect(ROLE_HOME.owner).toBe("/staff");
  });

  it("labels and describes every role", () => {
    for (const role of ROLES) {
      expect(ROLE_LABELS[role].length).toBeGreaterThan(0);
      expect(ROLE_BLURB[role].length).toBeGreaterThan(0);
    }
  });

  it("guards unknown roles", () => {
    expect(isRole("customer")).toBe(true);
    expect(isRole("owner")).toBe(true);
    expect(isRole("guest")).toBe(false);
    expect(isRole(undefined)).toBe(false);
    const role: Role = "staff";
    expect(isRole(role)).toBe(true);
  });
});
