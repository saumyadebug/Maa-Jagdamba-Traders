import { render, screen } from "@testing-library/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import UiKitScreen from "../../../app/_dev/ui-kit";

// The showcase only calls the router from press handlers, and expo-router's
// hook needs a mounted routing-queue context — a stub is enough here.
jest.mock("expo-router", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

// Official jest mock: safe-area hooks fall back to zero insets in tests.
jest.mock("react-native-safe-area-context", () => {
  const mockContext = jest.requireActual<typeof import("react-native-safe-area-context/jest/mock")>(
    "react-native-safe-area-context/jest/mock",
  );
  return (mockContext as { default?: unknown }).default ?? mockContext;
});

describe("UI Kit showcase route", () => {
  it("mounts the dev-only showcase with its header and sections", async () => {
    await render(
      <SafeAreaProvider>
        <UiKitScreen />
      </SafeAreaProvider>,
    );

    expect(screen.getByText("UI Kit Showcase")).toBeTruthy();
    expect(screen.getByText("Foundations")).toBeTruthy();
    expect(screen.getByText("Management kit →")).toBeTruthy();
    // Section chip + hero action can both mention "Catalogue" — at least one must render.
    expect(screen.getAllByText("Catalogue").length).toBeGreaterThan(0);
  });
});
