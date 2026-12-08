export interface Task {
    id: number;
    title: string;
    description: string;
    dueDate: string;
    priority: "Low" | "Medium" | "High";
    status:"To Do" | "In Progress" | "Completed";
}
export type TaskInput = Omit<Task, "id">;