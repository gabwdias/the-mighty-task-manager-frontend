import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import TaskItem from "./components/TaskItem";

const App = () => {
    const [taskList, setTaskList] = useState([
        {
            id: "1",
            description: "Task 1",
            isCompleted: true,
        },
        {
            id: "2",
            description: "Task 2",
            isCompleted: false,
        },
    ]);

    return (
        <>
            {taskList.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </>
    );
};

export default App;
