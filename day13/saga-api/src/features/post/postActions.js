// Action Types
export const FETCH_POSTS_REQUEST = 'FETCH_POSTS_REQUEST';
export const FETCH_POSTS_SUCCESS = 'FETCH_POSTS_SUCCESS';
export const FETCH_POST_BY_ID_REQUEST = 'FETCH_POST_BY_ID_REQUEST';
export const FETCH_POST_BY_ID_SUCCESS = 'FETCH_POST_BY_ID_SUCCESS';
export const FETCH_POSTS_FAILURE = 'FETCH_POSTS_FAILURE';

// here we have types of action
// Action Creators
export const fetchPostsRequest = () => ({ 
    type: FETCH_POSTS_REQUEST 
});
export const fetchPostsSuccess = (data) => ({ 
    type: FETCH_POSTS_SUCCESS, 
    payload: data 
});
export const fetchPostByIdRequest = (id) => ({ 
    type: FETCH_POST_BY_ID_REQUEST, 
    payload: id 
});
export const fetchPostByIdSuccess = (post) => ({ 
    type: FETCH_POST_BY_ID_SUCCESS, 
    payload: post 
});
export const fetchPostsFailure = (error) => ({ 
    type: FETCH_POSTS_FAILURE, 
    payload: error 
});
