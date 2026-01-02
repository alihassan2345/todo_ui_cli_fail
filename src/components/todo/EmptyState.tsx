"use client";

import { ClipboardList } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
      <ClipboardList className="w-16 h-16 text-gray-300 mb-4" />
      <h3 className="text-lg font-medium text-gray-900">No tasks found</h3>
      <p className="text-gray-500 max-w-xs text-center mt-1">
        Your todo list is currently empty. Add a task above to get started!
      </p>
    </div>
  );
}
