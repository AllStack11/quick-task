import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Task {
  id: number;
  text: string;
  isEditing: boolean;
  originalText?: string;
  completed: boolean;
  order: number;
}

interface SortableTaskProps {
  task: Task;
  isActive: boolean;
  onToggleComplete: (id: number) => void;
  onStartEditing: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onUpdateTaskText: (id: number, text: string) => void;
  onSaveTask: (id: number) => void;
  onCancelEditing: (id: number) => void;
  openMenuId: number | null;
  setOpenMenuId: (id: number | null) => void;
}

export function SortableTask({
  task,
  isActive,
  onToggleComplete,
  onStartEditing,
  onDeleteTask,
  onUpdateTaskText,
  onSaveTask,
  onCancelEditing,
  openMenuId,
  setOpenMenuId,
}: SortableTaskProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`menu-container bg-black border ${
        isDragging ? 'border-cyan-400 shadow-lg shadow-cyan-400/50' : 
        isActive ? 'border-cyan-400' : 'border-green-400'
      } p-4 transition-all duration-300 hover:border-cyan-400 hover:shadow-lg hover:shadow-green-400/20 cursor-grab active:cursor-grabbing`}
    >
      {task.isEditing ? (
        <div className="space-y-2">
          <input
            type="text"
            value={task.text}
            onChange={(e) => onUpdateTaskText(task.id, e.target.value)}
            className="w-full bg-black border border-cyan-400 text-green-400 p-2 font-mono focus:outline-none focus:border-green-300"
            placeholder="Edit task..."
          />
          <div className="flex space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSaveTask(task.id);
              }}
              className="p-2 bg-green-600 text-black hover:bg-green-500 transition-colors"
              title="Save"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onCancelEditing(task.id);
              }}
              className="p-2 bg-red-600 text-black hover:bg-red-500 transition-colors"
              title="Cancel"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            {/* Drag Handle */}
            <div
              {...attributes}
              {...listeners}
              className="text-green-400 hover:text-cyan-400 transition-colors cursor-grab active:cursor-grabbing"
              title="Drag to reorder"
              onClick={(e) => e.stopPropagation()}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
              </svg>
            </div>
            <span className="text-green-400 font-mono flex-1">{task.text}</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleComplete(task.id);
              }}
              className="p-2 bg-green-600 text-black hover:bg-green-500 transition-colors"
              title="Mark Complete"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
            {openMenuId === task.id ? (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartEditing(task.id);
                    setOpenMenuId(null);
                  }}
                  className="p-2 bg-blue-600 text-black hover:bg-blue-500 transition-colors"
                  title="Edit"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTask(task.id);
                    setOpenMenuId(null);
                  }}
                  className="p-2 bg-red-600 text-black hover:bg-red-500 transition-colors"
                  title="Delete"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenuId(null);
                  }}
                  className="p-2 bg-gray-600 text-black hover:bg-gray-500 transition-colors"
                  title="Close"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenuId(task.id);
                }}
                className="p-2 bg-cyan-600 text-black hover:bg-cyan-500 transition-colors"
                title="Options"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
