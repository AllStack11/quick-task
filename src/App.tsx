import { useState, useEffect, useRef } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core'
import type {
  DragEndEvent,
  DragStartEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import './App.css'
import TaskInput from './components/TaskInput'
import { useTasks } from './hooks/useTasks'
import { SortableTask } from './components/SortableTask'

function App() {
  const {
    tasks,
    addTask,
    deleteTask,
    startEditing,
    updateTaskText,
    saveTask,
    cancelEditing,
    toggleComplete,
    reorderTasks } = useTasks()

  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [activeTask, setActiveTask] = useState<number | null>(null);
  const [telemetry, setTelemetry] = useState({
    ping: 45,
    bandwidth: 56.7,
    packets: 1247,
    uptime: '2:34:12'
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Only start dragging after 8px of movement
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveTask(event.active.id as number);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (over && active.id !== over.id) {
      reorderTasks(active.id as number, over.id as number);
    }
  };

  const incompleteTasks = tasks.filter(task => !task.completed)
  const doneTasks = tasks.filter(task => task.completed)

  // Fake telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ping: Math.floor(Math.random() * 20) + 25,
        bandwidth: Math.round((Math.random() * 20 + 40) * 10) / 10,
        packets: prev.packets + Math.floor(Math.random() * 10) + 1,
        uptime: new Date(Date.now() - Math.random() * 86400000).toISOString().substr(11, 8)
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openMenuId && !(event.target as Element).closest('.menu-container')) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openMenuId]);

  return (
    <div className="min-h-screen bg-black font-mono relative overflow-hidden">
      {/* CRT Scanlines */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent bg-repeat animate-pulse opacity-30"></div>

      {/* Matrix rain effect */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-green-400 text-xs opacity-20 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            {Array.from({ length: 30 }).map((_, j) => (
              <div key={j} className="leading-none">
                {String.fromCharCode(65 + Math.floor(Math.random() * 26))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Telemetry Panel */}
      <div className="absolute top-4 right-4 bg-black border-2 border-green-400 p-4 font-mono text-xs text-green-400 z-50">
        <div className="mb-2 text-green-300 font-bold">SYSTEM TELEMETRY</div>
        <div>PING: {telemetry.ping}ms</div>
        <div>BANDWIDTH: {telemetry.bandwidth}Kbps</div>
        <div>PACKETS: {telemetry.packets}</div>
        <div>UPTIME: {telemetry.uptime}</div>
        <div className="mt-2 w-full bg-green-900 h-1">
          <div
            className="bg-green-400 h-1 transition-all duration-1000"
            style={{ width: `${Math.min(telemetry.bandwidth / 60 * 100, 100)}%` }}
          ></div>
        </div>
      </div>

      <div className="relative z-10 p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-green-400 mb-2 animate-pulse">
            QUICK TASK PRO
          </h1>
          <div className="text-cyan-400 text-sm">
            [ESTABLISHING CONNECTION...]
            <span className="animate-blink">█</span>
          </div>
        </div>

        {/* Main Interface */}
        <div className="max-w-4xl mx-auto bg-gray-900 border-2 border-green-400 p-6 shadow-lg shadow-green-400/20">
          {/* Task Input */}
          <div className="mb-8 bg-black border border-cyan-400 p-4">
            <div className="text-cyan-400 text-sm mb-2">ADD NEW TASK:</div>
            <TaskInput onAddTask={addTask} />
          </div>

          {/* Tasks Section */}
          <div className="mb-8">
            <div className="text-green-400 text-lg mb-4 border-b border-green-400 pb-1">
              ACTIVE TASKS [{incompleteTasks.length}]
            </div>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={incompleteTasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {incompleteTasks.map((task) => (
                    <SortableTask
                      key={task.id}
                      task={task}
                      isActive={activeTask === task.id}
                      onToggleComplete={toggleComplete}
                      onStartEditing={startEditing}
                      onDeleteTask={deleteTask}
                      onUpdateTaskText={updateTaskText}
                      onSaveTask={saveTask}
                      onCancelEditing={cancelEditing}
                      openMenuId={openMenuId}
                      setOpenMenuId={setOpenMenuId}
                    />
                  ))}
                </div>
              </SortableContext>
              <DragOverlay>
                {activeTask ? (
                  <div className="bg-black border border-cyan-400 p-4 shadow-lg shadow-cyan-400/50 opacity-80">
                    <div className="flex items-center space-x-3">
                      <div className="text-cyan-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                        </svg>
                      </div>
                      <span className="text-cyan-400 font-mono">
                        {incompleteTasks.find(t => t.id === activeTask)?.text}
                      </span>
                    </div>
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          </div>

          {/* Completed Tasks */}
          {doneTasks.length > 0 && (
            <div>
              <div className="text-cyan-400 text-lg mb-4 border-b border-cyan-400 pb-1">
                COMPLETED TASKS [{doneTasks.length}]
              </div>
              <div className="space-y-2">
                {doneTasks.map((task, index) => (
                  <div
                    key={task.id}
                    className="bg-gray-800 border border-cyan-400 p-4 opacity-75"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-cyan-400 font-mono flex-1 line-through">{task.text}</span>
                      <button
                        onClick={() => toggleComplete(task.id)}
                        className="p-2 bg-cyan-600 text-black hover:bg-cyan-500 transition-colors"
                        title="Mark Incomplete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-green-400 text-xs font-mono">
          <div className="animate-pulse">© 1995 QUICK TASK PRO v2.1.4</div>
          <div className="mt-2">CONNECTION SECURE | ENCRYPTION: 128-bit</div>
        </div>
      </div>
    </div>
  )
}

export default App;
