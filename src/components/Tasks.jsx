import { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import "./Tasks.scss";
import toast from "react-hot-toast";

import AddTask from "./AddTask";
import TaskItem from "./TaskItem";

const Tasks = () => {
    const [taskList, setTaskList] = useState([]);

    const fetchTasks = useCallback(async () => {
        try {
            const { data } = await axios.get(
                `${import.meta.env.VITE_API_URL}/tasks`
            );
            setTaskList(data);
        } catch (error) {
            toast.error("Unable to retrieve the tasks");
            console.log(error);
        }
    }, []);

    const lastTasks = useMemo(() => {
        return taskList.filter((task) => task.isCompleted === false);
    }, [taskList]);

    const completedTasks = useMemo(() => {
        return taskList.filter((task) => task.isCompleted === true);
    }, [taskList]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return (
        <div className="tasks-container">
            <h2>My latest tasks</h2>
            <div className="last-tasks">
                <h3>Last tasks</h3>
                <AddTask fetchTasks={fetchTasks} />
                <div className="tasks-list">
                    {lastTasks.map((lastTask) => (
                        <TaskItem
                            key={lastTask._id}
                            task={lastTask}
                            fetchTasks={fetchTasks}
                        />
                    ))}
                </div>
            </div>

            <div className="completed-tasks">
                <h3>Completed tasks</h3>
                <div className="tasks-list">
                    {completedTasks.map((completedTask) => (
                        <TaskItem
                            key={completedTask._id}
                            task={completedTask}
                            fetchTasks={fetchTasks}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Tasks;
