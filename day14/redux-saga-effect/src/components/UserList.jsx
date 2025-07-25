import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsersRequest } from '../features/user/userSlice';

// returns jsx code
// responsible for ui
const UserList = () => {
  const dispatch = useDispatch();
  const { users, isLoading, error } = useSelector((state) => state.user);

  const handleFetchUsers = () => {
    dispatch(fetchUsersRequest());
  };

  return (
    <div>
      <h2>User List</h2>
      <button onClick={handleFetchUsers}>Fetch Users</button>
      {isLoading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name} ({user.email})</li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
