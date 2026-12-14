import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import LoginPage from "./LoginPage";

describe("LoginPage", () => {
    it("shows an error and stays on Login when the password is wrong", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={["/login"]}>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/tasks" element={<h1>My Tasks</h1>} />
                </Routes>
            </MemoryRouter>
        );

        await user.type(screen.getByLabelText("Email"), "demo@example.com");
        await user.type(screen.getByLabelText("Password"), "wrong-password");
        await user.click(screen.getByRole("button", { name: "Log in" }));

        expect(screen.getByRole("alert")).toHaveTextContent("Invalid email or password");
        expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();    
    });
});