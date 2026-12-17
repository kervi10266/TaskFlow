
import { useState } from "react";
import { useTasks } from "../context/useTasks";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const { tasks, clearTasks } = useTasks();
  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="mt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-gray-900">My Tasks</h2>

        <div className="flex gap-2">
          {["all", "pending", "completed"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize ${
                filter === item
                  ? "bg-violet-600 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))
        ) : (
          <div className="rounded-xl border border-dashed bg-white py-12 text-center text-gray-500">
            {tasks.length === 0
              ? "No tasks yet. Add your first task!"
              : "No tasks found in this filter."}
          </div>
        )}
      </div>

      {tasks.length > 0 && (
        <button
          onClick={clearTasks}
          className="mt-5 text-sm font-semibold text-red-500 hover:text-red-700"
        >
          Clear All Tasks
        </button>
      )}
    </div>
  );
};

export default TaskList;
