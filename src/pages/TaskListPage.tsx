import { useEffect } from "react";
import TaskCard from "../components/TaskCard";
import { useTaskStore } from "../store/useTaskStore";
import {Link} from "react-router-dom";

function TaskListPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const status = useTaskStore((state) => state.status);
  const error = useTaskStore((state) => state.error);
  const loadTasks = useTaskStore((state) => state.loadTasks);

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  function retryLoading() {
    void loadTasks();
  }

  const loading = status === "idle" || status === "loading";

  return (
    <section>
      <h1>My tasks</h1>
      <Link to="/tasks/new" className="button">
        Add task
      </Link>

      {loading && <p role="status">Loading tasks...</p>}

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

      {status === "success" && tasks.length === 0 && (
        <p>No tasks yet.</p>
      )}

      {status === "success" && tasks.length > 0 && (
        <>
          <p>{tasks.length} tasks in your list.</p>

          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id}>
                <TaskCard task={task} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default TaskListPage;