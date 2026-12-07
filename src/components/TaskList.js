import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, deleteTask, toggleTask, updateTask }) {

  return (
    <div className="task-list">

      {tasks.length === 0 ? (
        <p className="empty-message">
          Aucune tâche pour le moment !
        </p>
      ) : (

        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            updateTask={updateTask}
          />
        ))

      )}

    </div>
  );
}

export default TaskList;