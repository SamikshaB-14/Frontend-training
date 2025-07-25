const initialState = {
  count: 0,
};

// reducer will change or update the value of state/props in redux store based on the type of action it recives.

export const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'INCREMENT_SUCCESS':
      return { ...state, count: state.count + 1 };
    case 'DECREMENT_SUCCESS':
      return { ...state, count: state.count - 1 };
    default:
      return state;
  }
};
