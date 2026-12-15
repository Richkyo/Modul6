import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';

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
      <p>Total tugas tersimpan di localStorage: {tasks.length}</p>
    </div>
  );
}

export default App;