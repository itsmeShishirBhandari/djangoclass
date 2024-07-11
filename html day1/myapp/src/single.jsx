// SingleTodoPage.js

import  { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const SingleTodoPage = () => {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/todos/${id}`);
        setTodo(response.data);
      } catch (error) {
        console.error('Error fetching todo: ', error);
      }
    };

    fetchTodo();
  }, [id]);

  if (!todo) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h2 className="text-lg font-medium mb-2">{todo.title}</h2>
      <p className="text-sm text-gray-600">User ID: {todo.userId}</p>
      <p className="text-sm text-gray-600">Completed: {todo.completed ? 'Yes' : 'No'}</p>
    </div>
  );
};

export default SingleTodoPage;
