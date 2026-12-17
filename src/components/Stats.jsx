
import { useTasks } from "../context/useTasks";

const Stats = () => {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  const stats = [
    { title: "Total Tasks", count: total, color: "bg-violet-100 text-violet-700" },
    { title: "Completed", count: completed, color: "bg-green-100 text-green-700" },
    { title: "Pending", count: pending, color: "bg-orange-100 text-orange-700" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((item) => (
        <div key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">{item.title}</p>
          <h2 className={`mt-3 w-fit rounded-lg px-3 py-1 text-2xl font-bold ${item.color}`}>
            {item.count}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default Stats;
