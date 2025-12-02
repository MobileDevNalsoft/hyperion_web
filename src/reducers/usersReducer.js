import * as ACTION_TYPES from 'actions';

const initialState = {
  loading: true,
  users: []
};

export default (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.GET_USERS_SETTINGS_REQUEST:
      return {
        ...state,
        loading: true
      };

    case ACTION_TYPES.GET_USERS_SETTINGS_SUCCESS:
      return {
        ...state,
        loading: false,
        users: action.payload
      };

    case ACTION_TYPES.GET_USERS_SETTINGS_FAIL:
      return {
        ...state,
        loading: false
      };

    case ACTION_TYPES.RESET_SETTINGS:
      return initialState;

    default:
      return state;
  }
};
