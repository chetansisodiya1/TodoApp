import { useState } from "react";
import { useTodo } from "../contexts";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = todo.trim();
    if (!trimmed) return;

    addTodo({ todo: trimmed, complete: false });
    setTodo("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-2xl bg-stone-100/80 p-1.5 pl-3.5 ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-stone-900/10 focus-within:shadow-sm"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 text-stone-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>

      <input
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        type="text"
        placeholder="Add a task and press Enter"
        className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-stone-800 placeholder-stone-400 outline-none"
      />

      <button
        type="submit"
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-stone-900 px-4 text-sm font-medium text-white transition hover:bg-stone-700 active:scale-95"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add
      </button>
    </form>
  );
}

export default TodoForm;
