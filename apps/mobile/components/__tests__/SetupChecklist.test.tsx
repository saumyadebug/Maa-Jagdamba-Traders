import { render, screen } from "@testing-library/react-native";

import { SETUP_CHECKS, SetupChecklist } from "../SetupChecklist";

describe("SetupChecklist", () => {
  it("renders the heading and every Phase 1 foundation check", async () => {
    await render(<SetupChecklist />);

    expect(screen.getByText("Project setup checklist")).toBeTruthy();
    expect(SETUP_CHECKS.length).toBeGreaterThan(0);

    for (const check of SETUP_CHECKS) {
      expect(screen.getByText(check)).toBeTruthy();
    }
  });

  it("keeps a single-sentence check list for the blank app", () => {
    expect(SETUP_CHECKS).toContain("Expo SDK 58 + React Native 0.88");
    expect(SETUP_CHECKS).toContain("Expo Router navigation ready");
    expect(SETUP_CHECKS).toContain("No Web/PWA build in MVP");
  });
});
