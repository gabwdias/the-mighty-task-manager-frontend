import { useEffect, useState } from "react";
import "./App.css";
import TaskItem from "./components/TaskItem";
import axios from "axios";

const App = () => {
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
        <>
            {taskList.map((task) => (
                <TaskItem key={task._id} task={task} />
            ))}
        </>
    );
};

export default App;
