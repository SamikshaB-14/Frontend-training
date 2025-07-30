import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
// These are async thunk actions created in postSlice
import { fetchAllPosts, fetchPostById } from "../features/post/postSlice";

const PostSearch = () => {
  // Local state for the search input
  const [searchId, setSearchId] = useState("");

  const dispatch = useDispatch();
  const { isLoading, data, error } = useSelector((state) => state.posts);
  // state.posts comes from rootReducer (combineReducers

  const handleSearch = () => { // this will search for post based on id
    if (searchId.trim()) dispatch(fetchPostById(searchId));
  };

  const handleDisplayAll = () => { //this will display all the posts
    dispatch(fetchAllPosts());
  };

  return (
    <div style={{ padding: "1rem" }} className="container">
      <h2>Search Posts</h2>
      <input
        type="text"
        placeholder="Enter Post ID"
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />
      <br /> <br />
      <button onClick={handleSearch} style={{backgroundColor:"skyblue"}}>Search</button>{' '}
      <button onClick={handleDisplayAll} style={{backgroundColor:"skyblue"}}>Display All</button>

      {isLoading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {data.map((post) => (
          <li key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostSearch;
