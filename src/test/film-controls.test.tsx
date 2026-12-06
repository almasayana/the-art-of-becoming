import { fireEvent, render, screen, cleanup, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Film } from "@/components/film/Chapters";
import { Chrome } from "@/components/film/Chrome";

afterEach(cleanup);

describe("Perspective keyboard navigation", () => {
  it("moves selection with arrow keys, wraps, and leaves only the selection tabbable", () => {
    render(<Film />);
    const analyst = screen.getByRole("radio", { name: "The Analyst" });
    const creative = screen.getByRole("radio", { name: "The Creative" });
    const explorer = screen.getByRole("radio", { name: "The Explorer" });
    analyst.focus();
    fireEvent.keyDown(analyst, { key: "ArrowRight" });
    expect(creative).toHaveFocus();
    expect(creative).toHaveAttribute("aria-checked", "true");
    expect(analyst.tabIndex).toBe(-1);
    expect(creative.tabIndex).toBe(0);
    fireEvent.keyDown(creative, { key: "ArrowDown" });
    expect(explorer).toHaveFocus();
    fireEvent.keyDown(explorer, { key: "ArrowRight" });
    expect(analyst).toHaveFocus();
    fireEvent.keyDown(analyst, { key: "ArrowLeft" });
    expect(explorer).toHaveFocus();
    fireEvent.keyDown(explorer, { key: "Home" });
    expect(analyst).toHaveFocus();
    fireEvent.keyDown(analyst, { key: "End" });
    expect(explorer).toHaveFocus();
  });
});

describe("Chapter Index keyboard controls", () => {
  it("focuses search on opening and restores the trigger after Escape", async () => {
    render(<Chrome />);
    const trigger = screen.getByRole("button", { name: "Chapter Index" });
    trigger.focus();
    fireEvent.click(trigger);
    expect(screen.getByRole("textbox")).toHaveFocus();
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" });
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it.each(["ctrlKey", "metaKey"])("toggles with %s+K and restores original focus", async (modifier) => {
    render(<Chrome />);
    const language = screen.getByRole("button", { name: "English" });
    language.focus();
    fireEvent.keyDown(window, { key: "k", [modifier]: true });
    expect(screen.getByRole("textbox")).toHaveFocus();
    fireEvent.keyDown(window, { key: "k", [modifier]: true });
    await waitFor(() => expect(language).toHaveFocus());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});