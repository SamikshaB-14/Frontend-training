
import { FETCH_START, FETCH_SUCCESS, FETCH_FAILURE } from './postTypes';

// Initial state for post slice
const initialState = {
  isLoading: false, // when api call will take place, isLoading will be true
  data: [],
  error: '',
};

// Reducer handles dispatched actions and updates the state accordingly
export default function postReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_START:
      return { ...state, isLoading: true, error: '' };
    case FETCH_SUCCESS:
      return { ...state, isLoading: false, data: action.payload };
    case FETCH_FAILURE:
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
}

// Action creators
export const fetchStart = () => ({ type: FETCH_START });
export const fetchSuccess = (data) => ({ type: FETCH_SUCCESS, payload: data });
export const fetchFailure = (error) => ({ type: FETCH_FAILURE, payload: error });

// Thunk here is to fetch all posts
export const fetchAllPosts = () => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await res.json();
    dispatch(fetchSuccess(data));
  } catch (error) {
    dispatch(fetchFailure(error.message));
  }
};

// Thunk to fetch post by ID
export const fetchPostById = (id) => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await res.json();
    dispatch(fetchSuccess([data])); // wrapped in array for consistency
  } catch (error) {
    dispatch(fetchFailure(error.message));
  }
};
