import * as ACTION_TYPES from 'actions';

const initialState = {
  loading: false,
  error: false,
  loggedIn: false,
  pages: [],
  authorizeLoading: false
};

export default (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.LOGIN_REQUEST:
      return {
        ...state,
        loading: true
      };

    case ACTION_TYPES.LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        loggedIn: true
      };

    case ACTION_TYPES.LOGIN_FAIL:
      return {
        ...state,
        loading: false,
        error: true
      };

    case ACTION_TYPES.AUTHORIZE_REQUEST:
      return {
        ...state,
        authorizeLoading: true
      };

    case ACTION_TYPES.AUTHORIZE_SUCCESS:
      return {
        ...state,
        pages: action.payload.pages,
        authorizeLoading: false
      };


    case ACTION_TYPES.AUTHORIZE_FAIL:
      return {
        ...state,
        authorizeLoading: true
      };

    default:
      return state;
  }
};
