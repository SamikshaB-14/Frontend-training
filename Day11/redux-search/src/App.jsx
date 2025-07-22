import React from 'react';
import { Provider } from 'react-redux';
import store from './app/store';
import PostSearch from './components/PostSearch';

// provider makes redux store available to all components. 
const App = () => {
  return (
    <Provider store={store}>
      <PostSearch />
    </Provider>
  );
};

export default App;
