import { useState } from "react";
import "./AddTask.scss";
import CustomInput from "./CustomInputs";

const AddTask = () => {
    const [task, setTask] = useState("");

    const onChange = (e) => {
        setTask(e.target.value);
    };

    return (
        <>
            <div className="add-task-container">
                <CustomInput
                    label={"Add a task"}
                    value={task}
                    onChange={onChange}
                />
            </div>
        </>
    );
};

export default AddTask;
