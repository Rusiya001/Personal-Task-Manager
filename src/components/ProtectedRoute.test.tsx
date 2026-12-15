import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { useAuthStore } from "../store/useAuthStore";
import ProtectedRoute from "./ProtectedRoute";

describe("ProtectedRoute", () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  it("redirects to Login when the user is not logged in", async () => {
    render(
      <MemoryRouter initialEntries={["/tasks"]}>
        <Routes>
          <Route path="/login" element={<h1>Login</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/tasks" element={<h1>My Tasks</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const loginHeading = await screen.findByRole("heading", { name: "Login" });
    expect(loginHeading).toBeInTheDocument();

    expect(screen.queryByRole("heading", { name: "My Tasks" })).not.toBeInTheDocument();
  });
});