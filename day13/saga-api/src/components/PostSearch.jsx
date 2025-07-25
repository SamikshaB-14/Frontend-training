import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchPostsRequest,
  fetchPostByIdRequest,
} from '../features/post/postActions';
// postSearch is responsible to return the jsx to the ui 
// it will display the result based on the input 
function PostSearch() {
  const [searchId, setSearchId] = useState('');
  const dispatch = useDispatch();

  const { isLoading, data, error } = useSelector((state) => state.posts);

  const handleChange = (e) => {
    setSearchId(e.target.value);
  };

  const handleSearch = () => {
    const id = searchId.trim();
    if (id) dispatch(fetchPostByIdRequest(id));
  };

  const handleDisplayAll = () => {
    dispatch(fetchPostsRequest());
  };

  return (
    <div style={{ marginTop: '0px'}}>
    <div style={{ padding: '1rem', marginTop: '2px' }} >
      <h2>Search Posts</h2>
      <input
        type="text"
        placeholder="Enter Post ID"
        value={searchId}
        onChange={handleChange}
      />{' '}
      <button onClick={handleSearch} style={{ background: 'skyblue' }}>
        Search
      </button>{' '}
      <button onClick={handleDisplayAll} style={{ background: 'skyblue' }}>
        Display All
      </button>

      {isLoading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul>
        {data.map((post) => (
          <li key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </li>
        ))}
      </ul> </div>
    </div>
  );
}

export default PostSearch;
