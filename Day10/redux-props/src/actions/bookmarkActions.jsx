export const ADD_BOOKMARK = 'ADD_BOOKMARK';
export const DELETE_BOOKMARK = 'DELETE_BOOKMARK';

// action creator to add a bookmark
export const createBookmark = (bookmark) => {
    return {
        type: ADD_BOOKMARK,
        payload: bookmark
    };
};

export const deleteBookmark = (index) => {
  return {
    type: DELETE_BOOKMARK,
    payload: index, // Index of the bookmark to delete
  };
};