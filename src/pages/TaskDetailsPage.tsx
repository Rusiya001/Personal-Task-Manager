import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import { useTaskStore } from "../store/useTaskStore";


function TaskDetailsPage() {
  const { id } = useParams();

  const tasks = useTaskStore((state) => state.tasks);
  const status = useTaskStore((state) => state.status);
  const error = useTaskStore((state) => state.error);
  const loadTasks = useTaskStore((state) => state.loadTasks);
  const navigate = useNavigate();
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const[deleteError, setDeleteError] = useState("");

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

  function handleDelete() {
    const confirmed = window.confirm("Delete this task?");

    if(!confirmed){
      return;
    }

    setDeleteError("");

    try{
      deleteTask(taskId);
      navigate("/tasks");
    }catch{
      setDeleteError("Failed to delete task. Please try again.");
    }
  }

  return (
    <section>
      <Link to="/tasks" className="button button-secondary"> Back to tasks </Link>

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
            <div className="task-actions">
              <Link to={"/tasks/" + taskId + "/edit"} className="button">
                Edit task
              </Link>

              <button type="button" className="button button-delete" onClick={handleDelete}>
              Delete task
              </button>
            </div>

          {deleteError && (
            <p className="field-error" role="alert">
                {deleteError}
            </p>
          )}
        
        </div>

          
      )}
    </section>
  );
}

export default TaskDetailsPage;