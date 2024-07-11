// App.js
import React, { useEffect, useState } from 'react';
import './App.css';

const Card = () => {
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then((response) => response.json())
      .then(setTodo)
      .catch(console.error);
  }, []);

  if (!todo) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="p-4">
          <h1 className="text-xl font-bold mb-2">Todo Item</h1>
          <p className="text-gray-700 mb-4"><strong>Title:</strong> {todo.title}</p>
          <div className="text-sm text-gray-500">
            <p><strong>ID:</strong> {todo.id}</p>
            <p><strong>User ID:</strong> {todo.userId}</p>
            <p><strong>Completed:</strong> {todo.completed ? 'Yes' : 'No'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
