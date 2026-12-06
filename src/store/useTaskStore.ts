import {create} from 'zustand';
import {getTasks} from "../services/TaskService";
import type {Task} from "../types/Tasks";

interface TaskStore {
    tasks: Task[];
    status: 'idle' | 'loading' | 'success' | 'error';
    error: string;
    loadTasks: () => Promise<void>;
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
    return {
        tasks: [],
        status: 'idle',
        error: '',
        loadTasks: loadTasks,
    };
}    
)