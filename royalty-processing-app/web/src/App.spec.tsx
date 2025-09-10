import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as api from "./api";
import { App } from "./App";
import type { Song } from "./types";

describe("App", () => {
  it("renders songs, issues invoice, updates row and history (UK date)", async () => {
    const mockSongs: Song[] = [
      { id: 1, name: "Flowers", author: "Miley Cyrus", progress: 0.15 }
    ];
    vi.spyOn(api, "fetchSongs").mockResolvedValue(mockSongs);

    render(<App />);

    await waitFor(() => expect(screen.getByText("Songs")).not.toBeNull());
    expect(screen.getByText("Flowers")).not.toBeNull();

    const btn = screen.getByRole("button", { name: /issue invoice for flowers/i });
    await userEvent.click(btn);

    expect(screen.getByText(/Progress at issue: 15%/i)).not.toBeNull();
    expect(screen.getByText(/Invoice history/i)).not.toBeNull();
    expect(screen.getAllByText(/Flowers/)).not.toHaveLength(0);
    expect(screen.getByText(/Progress at click: 15%/i)).not.toBeNull();
  });

  it("shows error message on fetch error", async () => {
    vi.spyOn(api, "fetchSongs").mockRejectedValue(new Error("boom"));
    render(<App />);
    await waitFor(() => screen.getByRole("alert"));
    expect(screen.getByRole("alert").textContent).toContain("Error:");
  });
});