import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'daily_planner_tasks_v1';

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.error('Error leyendo localStorage:', error);
    return {};
  }
};

export const useTasks = () => {
  const [tasksByDate, setTasksByDate] = useState(loadFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksByDate));
    } catch (error) {
      console.error('Error guardando en localStorage:', error);
    }
  }, [tasksByDate]);

  const getTasksByDate = useCallback(
    (dateKey) => tasksByDate[dateKey] || [],
    [tasksByDate]
  );

  const addTask = useCallback((dateKey, taskData) => {
    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: taskData.title.trim(),
      startTime: taskData.startTime || '',
      endTime: taskData.endTime || '',
      category: taskData.category,
      priority: taskData.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasksByDate((prev) => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), newTask],
    }));
  }, []);

  const updateTask = useCallback((dateKey, taskId, updatedData) => {
    setTasksByDate((prev) => ({
      ...prev,
      [dateKey]: (prev[dateKey] || []).map((task) =>
        task.id === taskId ? { ...task, ...updatedData } : task
      ),
    }));
  }, []);

  const toggleTask = useCallback((dateKey, taskId) => {
    setTasksByDate((prev) => ({
      ...prev,
      [dateKey]: (prev[dateKey] || []).map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      ),
    }));
  }, []);

  const deleteTask = useCallback((dateKey, taskId) => {
    setTasksByDate((prev) => ({
      ...prev,
      [dateKey]: (prev[dateKey] || []).filter((task) => task.id !== taskId),
    }));
  }, []);

  return {
    getTasksByDate,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  };
};