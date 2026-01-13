import { useState } from "react";

const TaskItem = ({ task, setTasks }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const saveEdit = () => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id ? { ...t, title, description } : t
      )
    );
    setIsEditing(false);
  };

  const toggleStatus = () => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = () => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  };

  return (
    <div className="p-4 border rounded shadow-sm bg-gray-50">
      {isEditing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 mb-3 border rounded"
          />

          <button
            onClick={saveEdit}
            className="px-3 py-1 mr-2 text-white bg-green-500 rounded"
          >
            Save
          </button>

          <button
            onClick={() => setIsEditing(false)}
            className="px-3 py-1 text-white bg-gray-400 rounded"
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <h3 className="font-semibold">{task.title}</h3>
          <p>{task.description}</p>
          <p className="mb-3 text-sm text-gray-500">
            Status: {task.completed ? "Completed" : "Not Completed"}
          </p>

          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1 mr-2 text-white bg-blue-500 rounded"
          >
            Edit
          </button>

          <button
            onClick={deleteTask}
            className="px-3 py-1 mr-2 text-white bg-red-500 rounded"
          >
            Delete
          </button>

          <button
            onClick={toggleStatus}
            className="px-3 py-1 text-white bg-green-500 rounded"
          >
            {task.completed ? "Mark Incomplete" : "Mark Complete"}
          </button>
        </>
      )}
    </div>
  );
};

export default TaskItem;
