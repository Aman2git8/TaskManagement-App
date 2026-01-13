import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="min-h-screen py-10 bg-gray-100">
      <div className="max-w-2xl p-6 mx-auto bg-white rounded-lg shadow">
        <h1 className="mb-6 text-2xl font-bold text-center">Task Manager</h1>

        {/* ADD TASK FORMAT (STAYS FOREVER) */}
        <AddTask setTasks={setTasks} />

        {/* TASK LIST WITH EDIT ENABLED */}
        <TaskList tasks={tasks} setTasks={setTasks} />
      </div>
    </div>
  );
}

export default App;
