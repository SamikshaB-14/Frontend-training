import './App.css';
import React from 'react';
import { connect } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BookmarkForm from './components/BookmarkForm';
import { createBookmark, deleteBookmark } from './actions/bookmarkActions';

function App({ createBookmark, deleteBookmark, bookmarks }) {

  return (
    <>
      <div className='App'>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route
              path="/bookmarks/new"
              element={<BookmarkForm createBookmark={createBookmark} />}
            />
            <Route
              path="/"
              element={
                <div>
                  <h2>Bookmarks List</h2>
                  <ul>
                    {bookmarks.length > 0 ? (
                      bookmarks.map((bookmark, index) => (
                        <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          {bookmark.title}
                        <button onClick={() => deleteBookmark(index)}>Delete</button>
                        </li>
                      ))
                    ) : (
                      <p>No bookmarks available. Add some!</p>
                    )}
                  </ul>
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

const mapStateToProps = (state) => ({
  bookmarks: state.bookmarks.bookmarks,
});

const mapDispatchToProps = (dispatch) => ({
  createBookmark: (bookmark) => dispatch(createBookmark(bookmark)),
  deleteBookmark: (index) => dispatch(deleteBookmark(index)),
});

export default connect(mapStateToProps, mapDispatchToProps)(App);
