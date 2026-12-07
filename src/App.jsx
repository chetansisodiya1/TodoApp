import { useEffect, useMemo, useState } from "react";
import { TodoProvider } from "./contexts/TodoContexts";
import { TodoForm, TodoItem } from "./components";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Done" },
];

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("todos"));
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("all");

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? todo : t)));
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, complete: !t.complete } : t))
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.complete));
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const completed = todos.filter((t) => t.complete).length;
  const progress = todos.length ? (completed / todos.length) * 100 : 0;
  const remaining = todos.length - completed;

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.complete);
    if (filter === "completed") return todos.filter((t) => t.complete);
    return todos;
  }, [todos, filter]);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const subtitle =
    todos.length === 0
      ? "Small steps, big momentum."
      : remaining === 0
      ? "All clear. Take a breather."
      : `${remaining} task${remaining > 1 ? "s" : ""} left today.`;

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete, clearCompleted }}
    >
      <div className="relative min-h-screen overflow-hidden bg-[#f6f6f3] text-stone-900 antialiased">
        {/* ambient background */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-[-6rem] h-[26rem] w-[26rem] rounded-full bg-indigo-300/20 blur-[110px]" />
          <div className="absolute -right-32 top-32 h-[24rem] w-[24rem] rounded-full bg-amber-200/30 blur-[120px]" />
          <div className="absolute bottom-[-10rem] left-1/3 h-[22rem] w-[22rem] rounded-full bg-rose-200/20 blur-[120px]" />
        </div>

        <main className="relative mx-auto w-full max-w-xl px-5 pb-20 pt-12 sm:pt-16">
          {/* Header */}
          <header className="mb-9">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-stone-200/80 bg-white/70 px-3 py-1.5 text-[11px] font-medium tracking-wide text-stone-500 shadow-sm backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                {today}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-400">
                {completed}/{todos.length} done
              </span>
            </div>

            <h1 className="mt-5 font-serif text-[44px] leading-[1.02] tracking-tight text-stone-900 sm:text-[58px]">
              Today&rsquo;s <span className="italic text-indigo-600">focus</span>
            </h1>
            <p className="mt-2.5 max-w-sm text-sm text-stone-500">{subtitle}</p>
          </header>

          {/* Card */}
          <div className="rounded-3xl bg-white/80 p-5 shadow-[0_24px_70px_-40px_rgba(28,25,23,0.5)] ring-1 ring-stone-900/5 backdrop-blur-xl sm:p-7">
            <TodoForm />

            {todos.length > 0 && (
              <>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-stone-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-500 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium tabular-nums text-stone-400">
                    {Math.round(progress)}%
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div className="inline-flex rounded-full bg-stone-100/90 p-1">
                    {FILTERS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFilter(f.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                          filter === f.id
                            ? "bg-white text-stone-900 shadow-sm"
                            : "text-stone-500 hover:text-stone-800"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {completed > 0 && (
                    <button
                      type="button"
                      onClick={clearCompleted}
                      className="rounded-full px-2.5 py-1.5 text-xs font-medium text-stone-400 transition hover:bg-rose-50 hover:text-rose-500"
                    >
                      Clear done
                    </button>
                  )}
                </div>
              </>
            )}

            <div className="mt-3 flex flex-col divide-y divide-stone-100/80">
              {filteredTodos.length === 0 ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-stone-100 to-stone-50 text-stone-400 ring-1 ring-stone-900/5">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 11l3 3L22 4" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                  </div>
                  <p className="mt-4 text-sm font-medium text-stone-700">
                    {todos.length === 0 ? "Nothing here yet" : `No ${filter} tasks`}
                  </p>
                  <p className="mt-1 text-xs text-stone-400">
                    {todos.length === 0
                      ? "Add your first task above — keep it small."
                      : "Switch the filter to see more."}
                  </p>
                </div>
              ) : (
                filteredTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} />
                ))
              )}
            </div>
          </div>

          <p className="mt-9 text-center text-[11px] tracking-[0.18em] text-stone-400">
            REACT · CONTEXT API · TAILWIND CSS
          </p>
        </main>
      </div>
    </TodoProvider>
  );
}

export default App;
