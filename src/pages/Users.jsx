
import React from 'react';
import { Link } from 'react-router-dom';
import { users } from './UserName';


const Users = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold text-gray-800">Users List</h1>
      <ul className="mt-4 space-y-3">
        {users.map((user) => (
          <li key={user.id} className="p-4 border border-gray-300 rounded-md ">
            <Link to={`/users/${user.id}`} className="flex items-center justify-between text-blue-600 hover:underline">
              <span>{user.name} </span>
              <span className="ml-4 py-1 px-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">View Details</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;

