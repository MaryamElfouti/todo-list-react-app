import React, { useState } from 'react';

function TaskItem({ task, deleteTask, toggleTask, updateTask }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleSave = () => {
    if (editedText.trim() === '') {
      return;
    }

    updateTask(task.id, editedText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedText(task.text);
    setIsEditing(false);
  };

  return (
    <div className="task-item">

      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {isEditing ? (

        <input
          className="edit-input"
          type="text"
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSave();
            if (e.key === 'Escape') handleCancel();
          }}
          autoFocus
        />

      ) : (

        <span className={task.completed ? 'completed' : ''}>
          {task.text}
        </span>

      )}

      <div className="task-actions">

        {isEditing ? (
          <>
            <button onClick={handleSave}>
              Enregistrer
            </button>

            <button onClick={handleCancel}>
              Annuler
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)}>
              Modifier
            </button>

            <button onClick={() => deleteTask(task.id)}>
              Supprimer
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default TaskItem;