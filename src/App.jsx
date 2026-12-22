import { useState, useEffect, useMemo } from 'react';
import { toDateKey } from './utils/dateUtils';
import { useTasks } from './hooks/useTasks';
import { Header } from './components/Header';
import { DateNavigator } from './components/DateNavigator';
import { ProgressBar } from './components/ProgressBar';
import { FilterBar } from './components/FilterBar';
import { TimelineView } from './components/TimelineView';
import { TaskForm } from './components/TaskForm';

export function App() {
  const [selectedDate, setSelectedDate] = useState(() => toDateKey(new Date()));
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('mi_agenda_tema') === 'dark';
  });

  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const { getTasksByDate, addTask, updateTask, toggleTask, deleteTask } = useTasks();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('mi_agenda_tema', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('mi_agenda_tema', 'light');
    }
  }, [darkMode]);

  const dayTasks = getTasksByDate(selectedDate);
  const completedCount = dayTasks.filter((t) => t.completed).length;

  const filteredTasks = useMemo(() => {
    return dayTasks.filter((task) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'pending' && !task.completed) ||
        (statusFilter === 'completed' && task.completed);

      const matchesCategory =
        categoryFilter === 'all' || task.category === categoryFilter;

      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      return matchesStatus && matchesCategory && matchesSearch;
    });
  }, [dayTasks, statusFilter, categoryFilter, searchQuery]);

  const handleOpenNew = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingTask) {
      updateTask(selectedDate, editingTask.id, formData);
    } else {
      addTask(selectedDate, formData);
    }
  };

  return (
    <div className="min-h-screen bg-slate-200/70 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <Header
          selectedDate={selectedDate}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
          onOpenNewTask={handleOpenNew}
        />

        <DateNavigator
          selectedDate={selectedDate}
          onChangeDate={setSelectedDate}
        />

        <ProgressBar completed={completedCount} total={dayTasks.length} />

        <FilterBar
          statusFilter={statusFilter}
          categoryFilter={categoryFilter}
          searchQuery={searchQuery}
          onStatusChange={setStatusFilter}
          onCategoryChange={setCategoryFilter}
          onSearchChange={setSearchQuery}
        />

        <TimelineView
          tasks={filteredTasks}
          onToggle={(id) => toggleTask(selectedDate, id)}
          onEdit={handleOpenEdit}
          onDelete={(id) => deleteTask(selectedDate, id)}
        />
      </main>

      <TaskForm
        isOpen={isFormOpen}
        initialData={editingTask}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}

export default App;