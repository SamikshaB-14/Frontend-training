import { all } from 'redux-saga/effects';
import { watchPostSagas } from '../features/post/postSaga';


// this is generator function
export default function* rootSaga() {
  yield all([
    watchPostSagas(), 
  ]);
}
