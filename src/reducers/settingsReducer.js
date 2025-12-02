import * as ACTION_TYPES from 'actions';

const initialState = {
  loading: true,
  settings: [],
  SQL: {},
  general: {},
  environment: {}
};

export default (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.GET_SQL_SETTINGS_REQUEST:
      return {
        ...state,
        loading: true
      };

    case ACTION_TYPES.GET_SQL_SETTINGS_SUCCESS:
      return {
        ...state,
        loading: false,
        SQL: action.payload
      };

    case ACTION_TYPES.GET_SQL_SETTINGS_FAIL:
      return {
        ...state,
        loading: false
      };

    case ACTION_TYPES.GET_GENERAL_SETTINGS_REQUEST:
      return {
        ...state,
        loading: true
      };

    case ACTION_TYPES.GET_GENERAL_SETTINGS_SUCCESS:
      return {
        ...state,
        loading: false,
        general: action.payload
      };

    case ACTION_TYPES.GET_GENERAL_SETTINGS_FAIL:
      return {
        ...state,
        loading: false
      };

    case ACTION_TYPES.GET_ENV_SETTINGS_REQUEST:
      return {
        ...state,
        loading: true
      };

    case ACTION_TYPES.GET_ENV_SETTINGS_SUCCESS:
      return {
        ...state,
        loading: false,
        environment: action.payload
      };

    case ACTION_TYPES.GET_ENV_SETTINGS_FAIL:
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
