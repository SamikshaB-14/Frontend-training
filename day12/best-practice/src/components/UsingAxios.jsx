import React, { useEffect, useState } from 'react';
import axios from 'axios'; // importing axios - npm install axios


const UsingAxios = () => {
  const [users, setUsers] = useState([]);  // Stores fetched data
  const [loading, setLoading] = useState(true);  // Shows loading spinner
  const [error, setError] = useState(null);  // Stores any fetch error
  const [page, setPage] = useState(1); // Current page number


  const limit = 10; // speacifying number of posts per page 


  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`
        );
        console.log('Fetched data:', response.data); // Axios puts data in .data
        setUsers(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };


    fetchData();
  }, [page]);


  const handlePageChange = (newPage) => {
    setPage(newPage);
  };


  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Blog Posts</h1>


      {loading && <p>Loading data...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}


      {!loading && !error && (
        <>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {users.map((user, index) => (
              <li
                key={user.id}
                style={{
                  marginBottom: '20px',
                  padding: '15px',
                  border: '1px solid #ccc',
                  borderRadius: '10px',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                  backgroundColor: '#fdfdfd',
                }}
              >
                <h2 style={{ color: '#333' }}>
                  {index + 1 + (page - 1) * limit}. {user.title}
                </h2>
                <p style={{ color: '#555', lineHeight: '1.6' }}>{user.body}</p>
              </li>
            ))}
          </ul>


          {/* Pagination */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                style={{
                  margin: '0 5px',
                  padding: '8px 16px',
                  backgroundColor: page === p ? '#007bff' : '#e0e0e0',
                  color: page === p ? '#fff' : '#000',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};


export default UsingAxios;
