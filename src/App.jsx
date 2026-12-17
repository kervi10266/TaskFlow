
import Navbar from "./components/Navbar";
import Stats from "./components/Stats";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-5xl px-5 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Good day! 👋
          </h1>
          <p className="mt-2 text-gray-500">
            Let's organize your work and get things done.
          </p>
        </div>

        <Stats />

        <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-gray-900">
            Add a New Task
          </h2>
          <AddTask />
        </div>

        <TaskList />
      </main>
    </div>
  );
};

export default App;
