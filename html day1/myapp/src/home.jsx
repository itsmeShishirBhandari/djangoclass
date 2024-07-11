import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
        setTodos(response.data);
      } catch (error) {
        console.error('Error fetching data: ', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {todos.map(todo => (
        <div key={todo.id} className="bg-white rounded-lg shadow-md p-4 w-64">
          <Link to={`/todo/${todo.id}`} className="block">
            <h2 className="text-lg font-medium mb-2">{todo.title}</h2>
            <p className="text-sm text-gray-600">User ID: {todo.userId}</p>
            <p className="text-sm text-gray-600">Completed: {todo.completed ? 'Yes' : 'No'}</p>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Home;
