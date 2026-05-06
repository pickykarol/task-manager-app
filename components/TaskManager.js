'use client';

import { useState, useEffect } from 'react';
import { Trash2, Plus } from 'lucide-react';

export default function TaskManager() {
  const [name, setName] = useState('');
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [newTaskInput, setNewTaskInput] = useState('');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedName = localStorage.getItem('taskManagerName');
    const savedTasks = localStorage.getItem('taskManagerTasks');

    if (savedName) {
      setName(savedName);
      setNameSubmitted(true);
    }

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('taskManagerTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save name to localStorage whenever it changes
  useEffect(() => {
    if (nameSubmitted) {
      localStorage.setItem('taskManagerName', name);
    }
  }, [name, nameSubmitted]);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setNameSubmitted(true);
    }
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskInput.trim()) {
      const newTask = {
        id: Date.now(),
        text: newTaskInput,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks([...tasks, newTask]);
      setNewTaskInput('');
    }
  };

  const toggleTaskCompletion = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const activeTasks = tasks.filter((task) => !task.completed);
  const doneTasks = tasks.filter((task) => task.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Name Input Section */}
        {!nameSubmitted ? (
          <div className="text-center py-20">
            <h1 className="text-4xl font-bold text-gray-800 mb-8">
              Welcome! What's your name?
            </h1>
            <form onSubmit={handleNameSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="px-6 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 transition"
                autoFocus
              />
              <button
                type="submit"
                className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
              >
                Let's Start!
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Greeting */}
            <div className="text-center py-8">
              <h1 className="text-4xl font-bold text-gray-800">
                Good day, <span className="text-indigo-600">{name}</span>!
              </h1>
              <p className="text-xl text-gray-600 mt-2">Let's plan your day</p>
              <button
                onClick={() => {
                  setNameSubmitted(false);
                  setName('');
                }}
                className="text-sm text-indigo-600 hover:underline mt-4"
              >
                Change name
              </button>
            </div>

            {/* Add Task Section */}
            <form onSubmit={handleAddTask} className="flex gap-2">
              <input
                type="text"
                value={newTaskInput}
                onChange={(e) => setNewTaskInput(e.target.value)}
                placeholder="Add a new task..."
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 transition"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
              >
                <Plus size={20} />
                Add Task
              </button>
            </form>

            {/* Active Tasks Section */}
            {activeTasks.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Active Tasks
                </h2>
                <div className="space-y-3">
                  {activeTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTaskCompletion(task.id)}
                        className="w-5 h-5 text-indigo-600 cursor-pointer"
                      />
                      <span className="flex-1 text-gray-800">{task.text}</span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {activeTasks.length === 0 && doneTasks.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg shadow-md">
                <p className="text-gray-500 text-lg">No tasks yet. Add one to get started!</p>
              </div>
            )}

            {/* Done Section */}
            {doneTasks.length > 0 && (
              <div className="bg-green-50 rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  ✓ Done ({doneTasks.length})
                </h2>
                <div className="space-y-3">
                  {doneTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-gray-50 transition"
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTaskCompletion(task.id)}
                        className="w-5 h-5 text-green-600 cursor-pointer"
                      />
                      <span className="flex-1 text-gray-800 line-through text-gray-500">
                        {task.text}
                      </span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
