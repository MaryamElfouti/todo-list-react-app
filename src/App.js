import React, { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Footer from './components/Footer';

import './App.css';

function App() {

  const [darkMode, setDarkMode] = useState(false);

  // Charger les tâches sauvegardées
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      return [];
    }
  });

  // Sauvegarder automatiquement les tâches
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Ajouter une tâche
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTasks(previousTasks => [...previousTasks, newTask]);
  };

  // Supprimer une tâche
  const deleteTask = (id) => {
    setTasks(previousTasks =>
      previousTasks.filter(task => task.id !== id)
    );
  };

  // Modifier une tâche
  const updateTask = (id, newText) => {
    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id
          ? { ...task, text: newText }
          : task
      )
    );
  };

  // Terminer une tâche
  const toggleTask = (id) => {
    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className={darkMode ? 'app dark' : 'app'}>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="main-content">

        <h1>My To-Do List</h1>

        <p>Organisez vos tâches facilement !</p>

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          updateTask={updateTask}
        />

      </main>

      <Footer />

    </div>
  );
}

export default App;