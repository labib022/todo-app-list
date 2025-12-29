import React, { useState } from 'react';

const TodoApp = () => {
  const [task, setTask] = useState('');
  const [allTasks, setAllTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;
    // console.log("Adding task")
    setAllTasks([...allTasks, { id: Date.now(), text: task }]);
    setTask('');
  };

  // delete task funtionality
  const deleteTask = (id) => {
    // console.log(id)
    const existingTasks = allTasks.filter((task) => task.id !== id);
    // console.log(existingTasks)
    setAllTasks(existingTasks);
  };

  // console.log(allTasks)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Todo List App</h1>

      {/* input field and button */}
      <div className="flex gap-2">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          type="text"
          name="text"
          id="text"
          placeholder="Enter a task"
          className="border p-2 rounded grow"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Task
        </button>
      </div>

      {/* show task */}
      <div>
        {allTasks.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {allTasks.map((task, index) => (
              <li
                key={task.id}
                className="flex justify-between items-center p-2 bg-gray-100 rounded shadow-sm"
              >
                <span>{task.text}</span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600 mt-4">No tasks yet. Add some!</p>
        )}
      </div>
    </div>
  );
};

export default TodoApp;
