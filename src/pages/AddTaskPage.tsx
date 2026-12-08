import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { useTaskStore } from "../store/useTaskStore";
import type { TaskInput } from "../types/Tasks";

function AddTaskPage() {
  const navigate = useNavigate();

  const status = useTaskStore((state) => state.status);
  const error = useTaskStore((state) => state.error);
  const loadTasks = useTaskStore((state) => state.loadTasks);
  const addTask = useTaskStore((state) => state.addTask);

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  function retryLoading() {
    void loadTasks();
  }

  function handleAddTask(task: TaskInput) {
    addTask(task);
    navigate("/tasks");
  }

  const initialValues: TaskInput = {
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    status: "To Do",
  };

  return (
    <section>
      <Link to="/tasks">Back to tasks</Link>

      <h1 className="details-heading">Add task</h1>

      <p>
        Changes are kept while the application is open.
        Refreshing the page restores the original tasks.
      </p>

      {(status === "idle" || status === "loading") && (
        <p role="status">Loading tasks...</p>
      )}

      {status === "error" && (
        <div>
          <p role="alert">{error}</p>

          <button
            type="button"
            className="button"
            onClick={retryLoading}
          >
            Try again
          </button>
        </div>
      )}

      {status === "success" && (
        <TaskForm
          initialValues={initialValues}
          submitLabel="Create task"
          onSubmit={handleAddTask}
        />
      )}
    </section>
  );
}

export default AddTaskPage;