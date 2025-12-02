import * as ACTION_TYPES from 'actions';

const initialState = {
  processInProgress: {},
  isThereAnyProcessLoading: false,
  isThereAnyProcessError: false,
  timelineEvents: [],
  timelineEventsLoading: false,
  timelineEventsError: false,
  entities: []
};

export default (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.HP_IS_THERE_ANY_PROCESS_REQUEST:
      return {
        ...state,
        isThereAnyProcessLoading: true
      };

    case ACTION_TYPES.HP_IS_THERE_ANY_PROCESS_SUCCESS:
      return {
        ...state,
        processInProgress: action.payload.count > 0 ? action.payload : {}
      };

    case ACTION_TYPES.HP_IS_THERE_ANY_PROCESS_FAIL:
      return {
        ...state,
        isThereAnyProcessLoading: false,
        isThereAnyProcessError: true
      };

    case ACTION_TYPES.HP_GET_TIMELINE_EVENTS_REQUEST:
      return {
        ...state,
        timelineEventsLoading: true
      };

    case ACTION_TYPES.HP_GET_TIMELINE_EVENTS_SUCCESS:
      return {
        ...state,
        timelineEventsLoading: false,
        timelineEvents: action.payload
      };

    case ACTION_TYPES.HP_GET_TIMELINE_EVENTS_FAIL:
      return {
        ...state,
        timelineEventsLoading: false,
        timelineEventsError: true
      };

      case ACTION_TYPES.HP_GET_ENTITIES_REQUEST:
        return {
          ...state,
          isThereAnyProcessLoading: true
        };
  
      case ACTION_TYPES.HP_GET_ENTITIES_SUCCESS:
        return {
          ...state,
          isThereAnyProcessLoading: false,
          entities: action.payload
        };
  
      case ACTION_TYPES.HP_GET_ENTITIES_FAIL:
        return {
          ...state,
          isThereAnyProcessLoading: false,
          isThereAnyProcessError: true
        };

    case ACTION_TYPES.HP_RESET_TIMELINE_EVENTS:
      return initialState;

    default:
      return state;
  }
};
