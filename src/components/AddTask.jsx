import { useState } from "react";

const AddTask = ({ setTasks }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title, description, completed: false },
    ]);

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 mb-3 border rounded"
      />

      <input
        type="text"
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-3 mb-3 border rounded"
      />

      <button className="w-full py-2 text-white bg-blue-500 rounded hover:bg-blue-600">
        Add Task
      </button>
    </form>
  );
};

export default AddTask;
