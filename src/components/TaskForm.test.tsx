import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TaskForm from "./TaskForm";

describe("TaskForm", () => {
    it("shows an error and disables submission for a short title", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        render(
            <TaskForm
            initialValues={{
            title: "Read lecture notes",
            description: "",
            dueDate: "2027-01-05",
            priority: "Medium",
            status: "To Do",
            }}
            submitLabel="Create task"
            onSubmit={onSubmit}
            />
        );

        const titleInput = screen.getByLabelText(/title/i);
        const submitButton = screen.getByRole("button", { name: "Create task" });
        expect(submitButton).toBeEnabled();

        await user.clear(titleInput);
        await user.type(titleInput, "Ab");
        await user.tab();

        expect(screen.getByText("The title must contain at least 3 characters.")).toBeInTheDocument();
        expect(submitButton).toBeDisabled();

        await user.click(submitButton);
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it("submits the task when the form is valid", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        const task = {
            title: "Read lecture notes",
            description: "",
            dueDate: "2027-01-05",
            priority: "Medium",
            status: "To Do",
        } as const;

        render(
            <TaskForm
            initialValues={task}
            submitLabel="Create task"
            onSubmit={onSubmit}
            />
        );

        await user.click(screen.getByRole("button", { name: "Create task" }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith(task);
    });
});