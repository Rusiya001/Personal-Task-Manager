export interface Task {
    id: number;
    title: string;
    description: string;
    dueDate: string;
    priority: "Low" | "Medium" | "High";
    status:"To do" | "In Progress" | "Completed";
}