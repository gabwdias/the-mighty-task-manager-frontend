import { useEffect, useState } from "react";
import axios from "axios";
import "./Tasks.scss";

const Tasks = () => {
    const [taskList, setTaskList] = useState([]);

    const fetchTasks = async () => {
        try {
            const { data } = await axios.get("http://localhost:8000/tasks");
            console.log(data);
            setTaskList(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div className="tasks-container">
            <h2>My Tasks</h2>
            <div className="last-tasks">
                <h3>Last tasks</h3>
                <div className="tasks-list">
                    {taskList
                        .filter((task) => !task.isCompleted)
                        .map((lastTask) => (
                            <p>{lastTask.description}</p>
                        ))}
                </div>
            </div>

            <div className="completed-tasks">
                <h3>Completed tasks</h3>
                <div className="tasks-list">
                    {taskList
                        .filter((task) => task.isCompleted)
                        .map((completedTask) => (
                            <p>{completedTask.description}</p>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default Tasks;
