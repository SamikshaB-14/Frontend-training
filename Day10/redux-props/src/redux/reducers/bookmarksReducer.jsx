import { ADD_BOOKMARK, DELETE_BOOKMARK } from "../../actions/bookmarkActions";

const initialState = {
    bookmarks: []
};

const bookmarksReducer = ( state = initialState, action) => {
    switch(action.type) {
        case ADD_BOOKMARK: 
        return {
            ...state,
            bookmarks: [...state.bookmarks, action.payload]
        };
        case DELETE_BOOKMARK:
        return {
        ...state,
          bookmarks: state.bookmarks.filter(
          (bookmark, i) => i !== action.payload
        ),
      };
        default:
            return state;
    }
}

export default bookmarksReducer;