import { useState } from "react";
import { useTodo } from "../contexts";

function TodoItem({ todo }) {
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  const saveTodo = () => {
    const trimmed = todoMsg.trim();
    if (trimmed) {
      updateTodo(todo.id, { ...todo, todo: trimmed });
    } else {
      setTodoMsg(todo.todo);
    }
    setIsTodoEditable(false);
  };

  return (
    <div className="group flex animate-fade-in-up items-center gap-3 py-3.5">
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => toggleComplete(todo.id)}
        aria-label={todo.complete ? "Mark as incomplete" : "Mark as complete"}
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
          todo.complete
            ? "border-indigo-500 bg-indigo-500 text-white"
            : "border-stone-300 text-transparent hover:border-indigo-400 hover:bg-indigo-50/60"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className={`h-3 w-3 transition-transform duration-200 ${
            todo.complete ? "scale-100" : "scale-50"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </button>

      {/* Text */}
      <input
        type="text"
        className={`min-w-0 flex-1 truncate bg-transparent text-[15px] outline-none transition ${
          todo.complete ? "text-stone-400 line-through" : "text-stone-700"
        } ${
          isTodoEditable
            ? "rounded-lg border border-indigo-200 bg-indigo-50/50 px-2 py-0.5 text-stone-800"
            : "border border-transparent"
        }`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && isTodoEditable) saveTodo();
          if (e.key === "Escape") {
            setTodoMsg(todo.todo);
            setIsTodoEditable(false);
          }
        }}
        readOnly={!isTodoEditable}
      />

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-1 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
        <button
          type="button"
          onClick={() => {
            if (todo.complete) return;
            if (isTodoEditable) saveTodo();
            else setIsTodoEditable(true);
          }}
          disabled={todo.complete}
          aria-label={isTodoEditable ? "Save task" : "Edit task"}
          className="grid h-7 w-7 place-items-center rounded-lg text-stone-400 transition hover:bg-stone-100 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-stone-400"
        >
          {isTodoEditable ? (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => deleteTodo(todo.id)}
          aria-label="Delete task"
          className="grid h-7 w-7 place-items-center rounded-lg text-stone-400 transition hover:bg-rose-50 hover:text-rose-500"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
