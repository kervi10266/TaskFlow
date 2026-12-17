
import { useState } from "react";
import { useTasks } from "../context/useTasks";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        placeholder="What do you need to do?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-violet-500"
      />

      <button
        type="submit"
        className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
      >
        + Add Task
      </button>
    </form>
  );
};

export default AddTask;
