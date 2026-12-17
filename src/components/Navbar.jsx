
const Navbar = () => {
  return (
    <nav className="flex items-center justify-between border-b bg-white px-6 py-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          TaskFlow
        </h1>
        <p className="text-sm text-gray-500">
          Manage your daily tasks
        </p>
      </div>

      <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
        My Workspace
      </span>
    </nav>
  );
};

export default Navbar;
