import {useEffect} from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import TaskForm from "../components/TaskForm";
import {useTaskStore} from "../store/useTaskStore";
import type {TaskInput} from "../types/Tasks";

function EditTaskPage() {
    const {id} = useParams();
    const navigate = useNavigate();
    const tasks = useTaskStore((state)=> state.tasks);
    const status = useTaskStore((state)=> state.status);
    const error = useTaskStore((state)=> state.error);
    const loadTasks = useTaskStore((state)=> state.loadTasks);
    const updateTask = useTaskStore((state)=> state.updateTask);
    const taskId = Number(id);
    const validId = Number.isInteger(taskId) && taskId > 0;
    const task = tasks.find((task) => task.id === taskId);

    useEffect(() => {
        if(validId){
            void loadTasks();
        }
    }, [loadTasks, validId]);

    function retryLoading() {
        void loadTasks();
    }

    function handleUpdateTask(updatedTask: TaskInput) {
        updateTask(taskId, updatedTask);
        navigate("/tasks/" + taskId);
    }

    const loading = status === "idle" || status === "loading";

    return (
        <section>
            <Link to="/tasks" className="button button-secondary" >Back to tasks</Link>
            <h1 className="details-heading">Edit task</h1>

            {!validId && (
                <div>
                    <h2>Task not found</h2>
                    <p>The task ID is invalid.</p>
                </div>
            )}

            {validId && loading && (
                <p role ="status">Loading task...</p>
            )}

            {validId && status === "error" && (
                <div>
                    <p role="alert">{error}</p>
                    <button type="button" className="button" onClick={retryLoading}>
                        Retry
                    </button>
                </div>
            )}

            {validId && status === "success" && !task && (
                <div>
                    <h2>Task not found</h2>
                    <p>The task does not exist.</p>
                </div>
            )}

            {validId && status === "success" && task && (
                <div>
                <TaskForm key={task.id} initialValues={task} submitLabel="Update Task" onSubmit={handleUpdateTask} />

                <Link to={"/tasks/" + task.id} className="button button-secondary" >Cancel Editing</Link>
                </div>
            )}

        </section>
    )
}
export default EditTaskPage;