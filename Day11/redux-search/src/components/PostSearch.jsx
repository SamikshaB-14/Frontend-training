import React, { Component } from 'react';
import { connect } from 'react-redux';
import { fetchAllPosts, fetchPostById } from '../features/post/postSlice';

/**
 * Class component that lets users:
 * - Search a single post by ID
 * - Fetch and display all posts
 * - Shows loading and error states
 */
class PostSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      searchId: '', // local state for input field
    };
  }

  // Handle input field change
  handleChange = (e) => {
    this.setState({ searchId: e.target.value });
  };

  // Dispatch fetch by ID when "Search" is clicked
  handleSearch = () => {
    const id = this.state.searchId.trim();
    if (id) this.props.fetchPostById(id);
  };

  // Dispatch fetch all when "Display All" is clicked
  handleDisplayAll = () => {
    this.props.fetchAllPosts();
  };

  render() {
    const { isLoading, data, error } = this.props; // props from Redux state

    return (
      <div style={{ padding: '1rem' }}>
        <h2>Search Posts</h2>

        {/* Input and buttons */}
        <input
          type="text"
          placeholder="Enter Post ID"
          value={this.state.searchId}
          onChange={this.handleChange}
        />{' '}
        <button onClick={this.handleSearch} style={{ background: "skyblue"}}>Search</button>{' '}
        <button onClick={this.handleDisplayAll} style={{ background: "skyblue"}}>Display All</button>

        {/* Loader */}
        {isLoading && <p>Loading...</p>}

        {/* Error display */}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {/* Render post list */}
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
  }
}

// Connect Redux state to props (mapStateToProps)
const mapStateToProps = (state) => ({
  isLoading: state.posts.isLoading,
  data: state.posts.data,
  error: state.posts.error,
});

// Connect Redux actions to props (mapDispatchToProps)
const mapDispatchToProps = {
  fetchAllPosts,
  fetchPostById,
};

// connect() binds Redux and component together
export default connect(mapStateToProps, mapDispatchToProps)(PostSearch);
