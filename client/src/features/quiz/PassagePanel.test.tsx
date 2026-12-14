// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PassagePanel } from "./PassagePanel";
import { PassageText } from "./PassageText";

// spec: docs/specs/reading-quiz-ui.md §Layout.3a–3c (revised 2026-09-13)
// The passage panel carries the ORIGINAL IMAGE only; the extracted OCR text moved to the question
// panel (PassageText). The image-missing fallback is driven by the <img> error event, so it needs a
// real DOM — the SSR render tests in ./render.test.tsx cover the placement, this covers the states.

afterEach(() => {
  // Auto-cleanup is off without vitest `globals`, so unmount explicitly between tests.
  cleanup();
});

describe("PassagePanel", () => {
  it("renders the original passage image scaled to the panel", () => {
    render(<PassagePanel questionId={7} hasPassage />);
    const img = screen.getByAltText("Original passage document");
    expect(img.getAttribute("src")).toBe("/api/questions/7/passage-image");
    expect(img.className).toContain("w-full");
  });

  it("carries no extracted text — that now lives with the question", () => {
    render(<PassagePanel questionId={7} hasPassage />);
    expect(screen.queryByText("Extracted text")).toBeNull();
  });

  // spec: §Layout.3c — a missing file degrades to a note, never a broken-image placeholder.
  it("replaces the image with a note when it fails to load", () => {
    render(<PassagePanel questionId={7} hasPassage />);
    fireEvent.error(screen.getByAltText("Original passage document"));
    expect(screen.queryByAltText("Original passage document")).toBeNull();
    expect(screen.getByText(/image unavailable/i)).toBeDefined();
  });

  it("says so when the question has no passage at all", () => {
    render(<PassagePanel questionId={7} hasPassage={false} />);
    expect(screen.getByText("No passage for this question.")).toBeDefined();
    expect(screen.queryByAltText("Original passage document")).toBeNull();
  });
});

describe("PassageText", () => {
  it("renders the OCR text under an 'Extracted text' heading, marked as French", () => {
    render(<PassageText text={"Ligne une.\nLigne deux."} />);
    expect(screen.getByText("Extracted text")).toBeDefined();
    const p = screen.getByText(/Ligne une\./);
    expect(p.getAttribute("lang")).toBe("fr");
    // Line breaks from the OCR output are preserved.
    expect(p.className).toContain("whitespace-pre-line");
  });
});
