
import { useTasks } from "../context/useTasks";

const TaskItem = ({ task }) => {
  const { deleteTask, toggleTask } = useTasks();

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border bg-white p-4">
      <div className="flex min-w-0 items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="h-5 w-5 accent-violet-600"
        />

        <span className={`break-words text-sm font-medium ${
          task.completed
            ? "text-gray-400 line-through"
            : "text-gray-800"
        }`}>
          {task.title}
        </span>
      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
