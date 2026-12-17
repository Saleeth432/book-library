import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

afterEach(cleanup);

const newestFirst = [
  "Atomic Habits",
  "Deep Work",
  "Rich Dad Poor Dad",
  "The Alchemist",
  "1984",
];

function bookTitles() {
  return screen.queryAllByRole("button")
    .filter(element => element.tagName === "ARTICLE")
    .map(card => within(card).getByRole("heading", { level: 2 }).textContent);
}

function search(query) {
  fireEvent.change(screen.getByRole("textbox", { name: "Search books" }), {
    target: { value: query },
  });
}

describe("book search and filters", () => {
  it("starts with the complete collection ordered newest first", () => {
    render(<App />);

    expect(bookTitles()).toEqual(newestFirst);
    expect(screen.getByText("Total Books: 5 • Showing: 5")).toBeTruthy();
  });

  it.each([
    ["  aToMiC  ", ["Atomic Habits"]],
    ["  cAL newPORT  ", ["Deep Work"]],
    ["dad", ["Rich Dad Poor Dad"]],
    ["1984", ["1984"]],
    [" \t ", newestFirst],
  ])("normalizes and matches title or author input %j", (query, expected) => {
    render(<App />);
    search(query);

    expect(bookTitles()).toEqual(expected);
    expect(screen.getByText(`Total Books: 5 • Showing: ${expected.length}`)).toBeTruthy();
  });

  it.each(["no such book", ".*", "[", "<img src=x onerror=alert(1)>"])(
    "handles unmatched or special-character input %j literally and can recover",
    query => {
      const { container } = render(<App />);
      search(query);

      expect(bookTitles()).toEqual([]);
      expect(screen.getByText("Total Books: 5 • Showing: 0")).toBeTruthy();
      expect(container.querySelector("img, script")).toBeNull();
      expect(screen.getByRole("textbox", { name: "Search books" }).value).toBe(query);

      search("");
      expect(bookTitles()).toEqual(newestFirst);
    },
  );

  it("intersects genre with search and restores matches when each filter is cleared", () => {
    render(<App />);
    const [genre] = screen.getAllByRole("combobox");

    fireEvent.change(genre, { target: { value: "Self-Help" } });
    expect(bookTitles()).toEqual(["Atomic Habits", "Deep Work"]);
    search("clear");
    expect(bookTitles()).toEqual(["Atomic Habits"]);
    expect(screen.getByText("Total Books: 5 • Showing: 1")).toBeTruthy();

    fireEvent.change(genre, { target: { value: "Fiction" } });
    expect(bookTitles()).toEqual([]);
    search("");
    expect(bookTitles()).toEqual(["The Alchemist"]);
    fireEvent.change(genre, { target: { value: "All" } });
    expect(bookTitles()).toEqual(newestFirst);
    expect(screen.getByText("Total Books: 5 • Showing: 5")).toBeTruthy();
    expect(screen.getByText("Most Common Genre: Self-Help")).toBeTruthy();
  });

  it("sorts the filtered subset both ways and restores the complete collection", () => {
    render(<App />);
    const [genre, sort] = screen.getAllByRole("combobox");

    fireEvent.change(sort, { target: { value: "oldest" } });
    expect(bookTitles()).toEqual([...newestFirst].reverse());
    fireEvent.change(genre, { target: { value: "Self-Help" } });
    expect(bookTitles()).toEqual(["Deep Work", "Atomic Habits"]);
    fireEvent.change(sort, { target: { value: "newest" } });
    expect(bookTitles()).toEqual(["Atomic Habits", "Deep Work"]);
    fireEvent.change(sort, { target: { value: "oldest" } });
    search("work");
    expect(bookTitles()).toEqual(["Deep Work"]);
    fireEvent.change(sort, { target: { value: "newest" } });
    expect(bookTitles()).toEqual(["Deep Work"]);
    search("");
    expect(bookTitles()).toEqual(["Atomic Habits", "Deep Work"]);
    fireEvent.change(genre, { target: { value: "All" } });
    expect(bookTitles()).toEqual(newestFirst);
  });
});
