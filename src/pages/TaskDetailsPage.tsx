import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import { useTaskStore } from "../store/useTaskStore";

function TaskDetailsPage() {
  const { id } = useParams();

  const tasks = useTaskStore((state) => state.tasks);
  const status = useTaskStore((state) => state.status);
  const error = useTaskStore((state) => state.error);
  const loadTasks = useTaskStore((state) => state.loadTasks);

  const taskId = Number(id);
  const validId = Number.isSafeInteger(taskId) && taskId > 0;

  useEffect(() => {
    if (validId) {
      void loadTasks();
    }
  }, [loadTasks, validId]);

  function retryLoading() {
    void loadTasks();
  }

  const task = tasks.find((task) => task.id === taskId);
  const loading = status === "idle" || status === "loading";

  return (
    <section>
      <Link to="/tasks">Back to tasks</Link>

      <h1 className="details-heading">Task details</h1>

      {!validId && (
        <div>
          <h2>Task not found</h2>
          <p>
            The task ID is invalid. Please choose a task from the list.
          </p>
        </div>
      )}

      {validId && loading && (
        <p role="status">Loading task...</p>
      )}

      {validId && status === "error" && (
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

      {validId && status === "success" && !task && (
        <div>
          <h2>Task not found</h2>
          <p>
            This task does not exist. Please choose another task.
          </p>
        </div>
      )}

      {validId && status === "success" && task && (
        <div>
            <TaskCard task={task} showDetailsLink={false} />

          <Link to={"/tasks/" + taskId + "/edit"} className="button">
            Edit task
          </Link>
          </div>
      )}
    </section>
  );
}

export default TaskDetailsPage;