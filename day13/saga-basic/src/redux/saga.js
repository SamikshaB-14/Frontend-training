import { put, takeEvery, delay } from 'redux-saga/effects';

// redux saga is all about generator function
// generator functions are derived as function * nameFunction() {}
// it yield the given operations.

function* incrementSaga() {
  yield delay(500); // simulate async delay
  yield put({ type: 'INCREMENT_SUCCESS' });
}

function* decrementSaga() {
  yield delay(500); // simulate async delay
  yield put({ type: 'DECREMENT_SUCCESS' });
}

function* counterSaga() {
  yield takeEvery('INCREMENT_REQUEST', incrementSaga);
  yield takeEvery('DECREMENT_REQUEST', decrementSaga);
}

export default counterSaga;
