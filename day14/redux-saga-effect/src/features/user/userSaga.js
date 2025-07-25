import { call, put, takeEvery, delay, select } from 'redux-saga/effects';
import axios from 'axios';
import {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFailure,
} from './userSlice';

// API call
function fetchUsersApi() {
  return axios.get('https://jsonplaceholder.typicode.com/users');
}

// Worker saga
function* fetchUsersWorker() {
  try {
    console.log('⏳ Saga started');
    yield delay(1000); // simulate loading

    const response = yield call(fetchUsersApi); // call effect
    yield put(fetchUsersSuccess(response.data)); // put effect

    // select effect to get state after update
    const state = yield select((state) => state.user);
    console.log('✅ Current user state:', state);
  } catch (error) {
    yield put(fetchUsersFailure(error.message));
  }
}

// Watcher saga
function* userSaga() {
  yield takeEvery(fetchUsersRequest.type, fetchUsersWorker); // watch for request action
}

export default userSaga;
