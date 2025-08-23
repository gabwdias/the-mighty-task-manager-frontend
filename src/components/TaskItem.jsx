const TaskItem = ({ task }) => {
    return (
        <>
            <h1>{task.description}</h1>
            <p>{task.isCompleted ? "Complete" : "Pending"}</p>
        </>
    );
};

export default TaskItem;
