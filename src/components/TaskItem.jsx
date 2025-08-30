import { AiFillDelete } from "react-icons/ai";
import axios from "axios";
import toast from "react-hot-toast";

import "./TaskItem.scss";

const TaskItem = ({ task, fetchTasks }) => {
    const handleTaskDeletion = async () => {
        try {
            await axios.delete(
                `${import.meta.env.VITE_API_URL}/tasks/${task._id}`
            );
            await fetchTasks();
            toast.success("The task was removed");
        } catch (error) {
            toast.error("There was an error deleting the task");
            console.log(error);
        }
    };

    const handleTaskCompletionChange = async (e) => {
        try {
            await axios.patch(
                `${import.meta.env.VITE_API_URL}/tasks/${task._id}`,
                {
                    isCompleted: e.target.checked,
                }
            );
            fetchTasks();
            toast.success("The task was updated");
        } catch (error) {
            toast.error("There was an errror updating the task status");
            console.log(error);
        }
    };

    return (
        <>
            <div className="task-item-container">
                <div className="task-description">
                    <label
                        className={
                            task.isCompleted
                                ? "checkbox-container-completed"
                                : "checkbox-container"
                        }
                    >
                        {task.description}
                        <input
                            type="checkbox"
                            defaultChecked={task.isCompleted}
                            onChange={(e) => handleTaskCompletionChange(e)}
                        />
                        <span
                            className={
                                task.isCompleted
                                    ? "checkmark completed"
                                    : "checkmark"
                            }
                        ></span>
                    </label>
                </div>
                <div className="delete">
                    <AiFillDelete
                        size={18}
                        color="#ffffff"
                        onClick={handleTaskDeletion}
                    />
                </div>
            </div>
        </>
    );
};

export default TaskItem;
