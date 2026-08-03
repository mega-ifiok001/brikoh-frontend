import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

// Trivial sanity component + test proving Vitest + React Testing Library
// are wired correctly. Delete once a real component test exists (Phase 5+).
function Sanity() {
  return <p>oja-frontend test runner is wired</p>;
}

describe("test runner sanity check", () => {
  it("renders a component and finds it via RTL queries", () => {
    render(<Sanity />);
    expect(
      screen.getByText("oja-frontend test runner is wired"),
    ).toBeInTheDocument();
  });
});
