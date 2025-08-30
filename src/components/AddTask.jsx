import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-hot-toast";

import "./AddTask.scss";
import CustomInput from "./CustomInputs";
import CustomButton from "./CustomButton";

const AddTask = ({ fetchTasks }) => {
    const [task, setTask] = useState("");

    const onChange = (e) => {
        setTask(e.target.value);
    };

    const handleTaskAddition = async () => {
        try {
            if (task.length === 0) {
                return toast.error("The tasks is missing a description");
            }

            await axios.post(`${import.meta.env.VITE_API_URL}/tasks`, {
                description: task,
                isCompleted: false,
            });

            await fetchTasks();
            setTask("");
            toast.success("The task was added!");
        } catch (error) {
            toast.error("Unable to add a task");
            console.log(error);
        }
    };

    return (
        <>
            <div className="add-task-container">
                <CustomInput
                    label={"Add a task"}
                    value={task}
                    onChange={onChange}
                    onEnterPress={handleTaskAddition}
                />
                <CustomButton onClick={handleTaskAddition}>
                    <FaPlus size={14} color="#ffffff" />
                </CustomButton>
            </div>
        </>
    );
};

export default AddTask;
