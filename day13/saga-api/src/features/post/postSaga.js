import { takeLatest, call, put, all } from 'redux-saga/effects';
import {
  FETCH_POSTS_REQUEST,
  FETCH_POST_BY_ID_REQUEST,
  fetchPostsSuccess,
  fetchPostByIdSuccess,
  fetchPostsFailure,
} from './postActions';

// Worker saga: fetch all posts 
function* fetchAllPostsSaga() {
  try {
    const res = yield call(fetch, 'https://jsonplaceholder.typicode.com/posts');
    const data = yield res.json();
    yield put(fetchPostsSuccess(data));
  } catch (error) {
    yield put(fetchPostsFailure(error.message));
  }
}

// Worker saga: fetch post by ID
function* fetchPostByIdSaga(action) {
  try {
    const res = yield call(fetch, `https://jsonplaceholder.typicode.com/posts/${action.payload}`);
    const data = yield res.json();
    yield put(fetchPostByIdSuccess([data])); // keep consistent array shape
  } catch (error) {
    yield put(fetchPostsFailure(error.message));
  }
}

// Watcher saga
export function* watchPostSagas() {
  yield all([
    takeLatest(FETCH_POSTS_REQUEST, fetchAllPostsSaga),
    takeLatest(FETCH_POST_BY_ID_REQUEST, fetchPostByIdSaga),
  ]);
}