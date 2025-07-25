import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import userReducer from '../features/user/userSlice';
import rootSaga from '../features/user/userSaga';

// Creating an instance of saga middleware
const sagaMiddleware = createSagaMiddleware();

// Adding custom middleware to the store:
// Disabling default thunk middleware because we are using redux-saga instead
// Then concatenating our saga middleware
const store = configureStore({
  reducer: {
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

// Running the root saga so that all the saga watchers start listening for actions
sagaMiddleware.run(rootSaga);

export default store;
