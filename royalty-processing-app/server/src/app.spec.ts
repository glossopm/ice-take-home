import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "./app";
import * as data from "./songs.data";
import type { Song } from "./types";

describe("API: /api/songs endpoint", () => {
  const mockSongs: Song[] = [
    { id: 1, name: "Test Song", author: "Test Author", progress: 0.5 },
    { id: 2, name: "Another Song", author: "Another Author", progress: 0.8 },
  ];

  beforeEach(() => {
    vi.spyOn(data, "songs", "get").mockReturnValue(mockSongs);
  });

  it("returns the mocked songs data", async () => {
    const res = await request(createApp()).get("/api/songs").expect(200);
    expect(res.body).toEqual(mockSongs);
  });

  it("returns 500 if songs data throws", async () => {
    vi.spyOn(data, "songs", "get").mockImplementation(() => {
      throw new Error("DB error");
    });
    const res = await request(createApp()).get("/api/songs");
    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty("error");
  });
});
