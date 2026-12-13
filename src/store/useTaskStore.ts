import {create} from 'zustand';
import {getTasks} from "../services/TaskService";
import type {Task, TaskInput} from "../types/Tasks";

interface TaskStore {
    tasks: Task[];
    status: 'idle' | 'loading' | 'success' | 'error';
    error: string;
    loadTasks: () => Promise<void>;
    addTask: (task: TaskInput) => void;
    updateTask: (id: number, task: TaskInput) => void;
    deleteTask: (id: number) => void;
}

export const useTaskStore = create<TaskStore>()(
    function (set, get){
        async function loadTasks() {
            const currentStatus = get().status;

            if (currentStatus === 'loading' || currentStatus === 'success') {
                return;
            }
            set({status: 'loading', error: ''});
            
            try{
                const tasks = await getTasks();
                set({tasks: tasks, status: 'success'});
            }catch{
                set({status: 'error', error: 'Failed to load tasks'});
            }
    }

    function addTask(task: TaskInput) {
        const currentState = get();
        if(currentState.status !== 'success'){
            throw new Error('Cannot add task when tasks are not loaded');
        }

        const currentTasks = currentState.tasks;

        let highestId = 0;
        for (const task of currentTasks) {
            if (task.id > highestId) {
                highestId = task.id;
            }
        }

        const newTask: Task = {
            id: highestId + 1,
            title: task.title,
            description: task.description,
            dueDate: task.dueDate,
            priority: task.priority,
            status: task.status,
        };

        set({
            tasks: [...currentTasks, newTask],
        })
    }

    function updateTask(id: number, task: TaskInput) {
        const currentState = get();

        if(currentState.status !== 'success'){
            throw new Error('Cannot update task when tasks are not loaded');
        }

        const updatedTasks: Task[] = [];
        let found = false;

        for (const existingTask of currentState.tasks) {
            if (existingTask.id === id) {
                const updatedTask: Task = {
                    id: existingTask.id,
                    title: task.title,
                    description: task.description,
                    dueDate: task.dueDate,
                    priority: task.priority,
                    status: task.status,
                };

                updatedTasks.push(updatedTask);
                found = true;
            }else{
                updatedTasks.push(existingTask);
            }
        }

        if(!found){
            throw new Error("Task not found");
        }
        set({
            tasks: updatedTasks,
        })
    }

    function deleteTask(id: number) {
        const currentState = get();

        if(currentState.status !== 'success'){
            throw new Error('Cannot delete task when tasks are not loaded');
        }

        const remainingTasks: Task[] = [];
        let found = false;

        for (const task of currentState.tasks) {
            if (task.id === id) {
                found = true;
            }else{
                remainingTasks.push(task);
            }
        }

        if(!found){
            throw new Error("Task not found");
        }

        set({tasks: remainingTasks,})
    }

    return {
        tasks: [],
        status: 'idle',
        error: '',
        loadTasks: loadTasks,
        addTask: addTask,
        updateTask: updateTask,
        deleteTask: deleteTask,
    };
}    
)