
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { users } from './UserName';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find(user => user.id === parseInt(id));

  if (!user) {
    return <h2 className="text-center text-red-600 text-xl">User not found</h2>;
  }

  return (
    <div className="p-6 text-center">
      <h1 className="text-4xl font-bold text-gray-800">{user.name}</h1>
      <p className="text-lg text-gray-600 mt-4">Email: {user.email}</p>
      <p className="text-lg text-gray-600 mt-2">Profession: {user.profession}</p>
      <img
        src={user.profileImage}
        alt={user.name}
        className="w-48 h-48 rounded-full mx-auto mt-4 shadow-lg"
      />
      <button
        onClick={() => navigate('/users')}
        className="mt-6 py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
      >
        Go Back
      </button>
    </div>
  );
};

export default UserDetail;

