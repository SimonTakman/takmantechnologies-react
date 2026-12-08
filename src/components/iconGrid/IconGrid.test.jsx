import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import IconGrid from "./IconGrid";

afterEach(() => vi.unstubAllGlobals());

it("opens a mailto link only when the email icon is clicked", () => {
  const location = { href: "" };
  vi.stubGlobal("location", location);
  const { container } = render(<IconGrid />);

  expect(container.innerHTML).not.toContain("@");
  fireEvent.click(screen.getByAltText("email"));
  expect(location.href).toMatch(/^mailto:[^@\s]+@[^@\s]+\.[a-z]+$/);
});
