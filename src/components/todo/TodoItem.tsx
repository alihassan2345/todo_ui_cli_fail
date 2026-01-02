"use client";

import { useState } from "react";
import { Trash2, CheckCircle, Circle } from "lucide-react";

interface Todo {
  id: string;
  title: string;
  isCompleted: boolean;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    await onToggle(todo.id, !todo.isCompleted);
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure?")) return;
    setLoading(true);
    await onDelete(todo.id);
    setLoading(false);
  };

  return (
    <div className={`flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm mb-2 ${loading ? "opacity-50" : ""}`}>
      <div className="flex items-center gap-3">
        <button onClick={handleToggle} disabled={loading}>
          {todo.isCompleted ? (
            <CheckCircle className="text-green-500 w-6 h-6" />
          ) : (
            <Circle className="text-gray-400 w-6 h-6" />
          )}
        </button>
        <span className={`${todo.isCompleted ? "line-through text-gray-400" : "text-gray-800"} font-medium`}>
          {todo.title}
        </span>
      </div>
      <button
        onClick={handleDelete}
        disabled={loading}
        className="text-red-400 hover:text-red-600 transition-colors"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
}
