import React, { useState } from 'react';

function TaskForm({ addTask }) {

  const [task, setTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === '') {
      return;
    }

    addTask(task);
    setTask('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">

      <input
        type="text"
        placeholder="Nouvelle tâche..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        Ajouter
      </button>

    </form>
  );
}

export default TaskForm;