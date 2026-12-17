import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import BookCard from "./BookCard";

afterEach(cleanup);

const book = {
  title: "A book",
  author: "An author",
  genre: "Fiction",
  year: 2025,
  description: "A".repeat(121),
};

describe("book content rendering", () => {
  it.each([0, 120, 121])(
    "preserves description content at the truncation boundary (length %i)",
    length => {
      const description = "A".repeat(length);
      const { container } = render(<BookCard {...book} description={description} />);
      const paragraph = container.querySelector(".desc");

      expect(paragraph.textContent).toBe(
        description.length > 120 ? description.slice(0, 120) + "…" : description,
      );
      fireEvent.click(screen.getByRole("button", { name: "Read More" }));
      expect(paragraph.textContent).toBe(description);
      fireEvent.click(screen.getByRole("button", { name: "Show Less" }));
      expect(paragraph.textContent).toBe(
        description.length > 120 ? description.slice(0, 120) + "…" : description,
      );
    },
  );

  it("toggles once per card or nested button click", () => {
    render(<BookCard {...book} />);
    const card = screen.getByRole("button", { name: /A book/ });
    fireEvent.click(card);
    expect(screen.getByRole("button", { name: "Show Less" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show Less" }));
    expect(screen.getByRole("button", { name: "Read More" })).toBeTruthy();
  });

  it("renders markup-like book fields as text, including after expansion", () => {
    const markup = '<img src=x onerror="alert(1)"><script>alert(1)</script>';
    const description = "A".repeat(121) + markup;
    const { container } = render(
      <BookCard {...book} title={markup} author={markup} genre={markup} description={description} />,
    );

    expect(screen.getByRole("heading", { name: markup }).textContent).toBe(markup);
    expect(container.querySelector(".badge").textContent).toBe(markup);
    expect(container.querySelector(".meta").textContent).toContain(markup);
    expect(container.querySelector("img, script")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Read More" }));
    expect(screen.getByText(description).textContent).toBe(description);
    expect(container.querySelector("img, script")).toBeNull();
  });
});
