import axios from "axios";

// Initial state for posts
const initialState = {
  data: [],
  isLoading: false,
  error: null,
};

// Action types
const FETCH_START = "posts/fetchStart";
const FETCH_SUCCESS = "posts/fetchSuccess";
const FETCH_FAILURE = "posts/fetchFailure";

// Reducer
export default function postReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_START:
      return { ...state, isLoading: true, error: null };
    case FETCH_SUCCESS:
      return { ...state, isLoading: false, data: action.payload };
    case FETCH_FAILURE:
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
}

// creating action
const fetchStart = () => ({ type: FETCH_START });
const fetchSuccess = (data) => ({ type: FETCH_SUCCESS, payload: data });
const fetchFailure = (error) => ({ type: FETCH_FAILURE, payload: error });

// Async thunk to fetch all posts
export const fetchAllPosts = () => async (dispatch) => {
  try {
    dispatch(fetchStart());
    const res = await axios.get(`https://jsonplaceholder.typicode.com/posts`);
    dispatch(fetchSuccess(res.data));
  } catch (err) {
    dispatch(fetchFailure(err.message));
  }
};

// Async thunk to fetch a post by ID
export const fetchPostById = (id) => async (dispatch) => {
  try {
    dispatch(fetchStart());
    const res = await axios.get(`https://jsonplaceholder.typicode.com/posts`);
    const post = res.data.find((p) => p.id === parseInt(id));
    dispatch(fetchSuccess(post ? [post] : []));
  } catch (err) {
    dispatch(fetchFailure(err.message));
  }
};
