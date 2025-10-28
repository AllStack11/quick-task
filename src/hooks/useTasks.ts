import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";

interface Task {
  id: number
  text: string
  isEditing: boolean
  originalText?: string
  completed: boolean
  order: number
}

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('quicktask-tasks', [])
  const [nextId, setNextId] = useLocalStorage<number>('quicktask-next-id', 1)

  const addTask = (taskText: string) => {
    if (taskText) {
      setTasks(prevTasks => [...prevTasks, { 
        id: nextId, 
        text: taskText, 
        isEditing: false, 
        completed: false,
        order: prevTasks.length
      }])
      setNextId(prevId => prevId + 1);
    }
  }
  const deleteTask = (idToDelete: number) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== idToDelete))
  }
  const startEditing = (id: number) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? { ...task, isEditing: true, originalText: task.text } : task))
  }
  const updateTaskText = (id: number, newText: string) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? { ...task, text: newText } : task))
  }
  const saveTask = (id: number) => {
    setTasks(prevTasks => prevTasks.map(task =>
      task.id === id ? { ...task, isEditing: false } : task
    ));
  };
  const cancelEditing = (id: number) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? { ...task, text: task.originalText || task.text, isEditing: false } : task))
  }
  const toggleComplete = (id: number) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? {...task, completed: !task.completed}: task))
  }

  const reorderTasks = (activeId: number, overId: number) => {
    setTasks(prevTasks => {
      const activeIndex = prevTasks.findIndex(task => task.id === activeId);
      const overIndex = prevTasks.findIndex(task => task.id === overId);
      
      if (activeIndex === -1 || overIndex === -1) return prevTasks;
      
      const newTasks = [...prevTasks];
      const [movedTask] = newTasks.splice(activeIndex, 1);
      newTasks.splice(overIndex, 0, movedTask);
      
      // Update order property for all tasks
      return newTasks.map((task, index) => ({
        ...task,
        order: index
      }));
    });
  }

  return {
    tasks,
    addTask,
    deleteTask,
    startEditing,
    updateTaskText,
    saveTask,
    cancelEditing,
    toggleComplete,
    reorderTasks
  };
}
