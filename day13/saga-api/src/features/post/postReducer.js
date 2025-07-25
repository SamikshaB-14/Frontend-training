import {
  FETCH_POSTS_REQUEST,
  FETCH_POSTS_SUCCESS,
  FETCH_POSTS_FAILURE,
  FETCH_POST_BY_ID_SUCCESS,
} from './postActions';

const initialState = {
  isLoading: false,
  data: [],
  error: '',
};
// this file contains reducer 
// reducer are responsible to update the value of state/prop in redux store 
// based on the action type it decided which operation would be performed 

const postReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_POSTS_REQUEST:
      return { ...state, isLoading: true, error: '' };

    case FETCH_POSTS_SUCCESS:
      return { ...state, isLoading: false, data: action.payload };

    case FETCH_POST_BY_ID_SUCCESS:
      return { ...state, isLoading: false, data: action.payload };

    case FETCH_POSTS_FAILURE:
      return { ...state, isLoading: false, error: action.payload };

    default:
      return state;
  }
};

export default postReducer;
