import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('kanban-mandiri-tasks');
    return saved
      ? JSON.parse(saved)
      : [{ id: 1, title: 'Contoh Tugas Awal dari PRD', priority: 'Tinggi', completed: false }];
  });

  useEffect(() => {
    localStorage.setItem('kanban-mandiri-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleToggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Papan Kanban Tugas Mandiri</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>
      <section className="kartu">
        <h2>Tambah Tugas Baru</h2>
        <TaskForm onAddTask={handleAddTask} />
      </section>
      <section className="kartu">
        <h2>Daftar Tugas</h2>
        <TaskList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </section>
    </div>
  );
}

export default App;