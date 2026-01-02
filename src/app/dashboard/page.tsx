"use client";

import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { LogOut, CheckSquare } from "lucide-react";
import CreateTodo from "@/components/todo/CreateTodo";
import TodoItem from "@/components/todo/TodoItem";

interface Todo {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: string;
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    try {
      const res = await fetch("/api/todos");
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchTodos();
    }
  }, [status]);

  const handleToggleTodo = async (id: string, isCompleted: boolean) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted }),
      });
      if (res.ok) {
        setTodos(todos.map(t => t.id === id ? { ...t, isCompleted } : t));
      }
    } catch (error) {
      console.error("Failed to update todo");
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setTodos(todos.filter(t => t.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete todo");
    }
  };

  if (status === "loading") return <div className="flex items-center justify-center min-h-screen">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="text-blue-600 w-6 h-6" />
            <span className="font-bold text-xl tracking-tight">AgenticTodos</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sm text-gray-600">
              {session?.user?.email}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-semibold">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">My Tasks</h1>
          <p className="text-gray-500">Capture your ideas and get things done.</p>
        </header>

        <section className="bg-white p-6 rounded-2xl shadow-sm border">
          <CreateTodo onCreated={fetchTodos} />

          {loading ? (
            <div className="text-center py-10 text-gray-400">Loading your list...</div>
          ) : todos.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-400 italic">No tasks yet. Fresh start!</p>
            </div>
          ) : (
            <div className="space-y-1">
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
