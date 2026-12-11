// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach } from "vitest";
import { useSettingsStore } from "./settings";

describe("useSettingsStore", () => {
  beforeEach(() => {
    useSettingsStore.setState({ keyboardShortcutsEnabled: true });
  });

  it("defaults keyboardShortcutsEnabled to true", () => {
    expect(useSettingsStore.getState().keyboardShortcutsEnabled).toBe(true);
  });

  it("updates keyboardShortcutsEnabled correctly", () => {
    useSettingsStore.getState().setKeyboardShortcutsEnabled(false);
    expect(useSettingsStore.getState().keyboardShortcutsEnabled).toBe(false);
  });
});
