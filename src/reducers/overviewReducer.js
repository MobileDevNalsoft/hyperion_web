import * as ACTION_TYPES from 'actions';

const initialState = {
  executionList: [],
  importSummaryList: [],
  queueList: [],
  execution: {},
  loadingExecutionSummary: true,
  loadingDetails: true,
  loadingImportSummary: true,
  loadingQueue: true
};

export default (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.GET_OVERVIEW_LIST_REQUEST:
      return {
        ...state,
        loadingExecutionSummary: true
      };

    case ACTION_TYPES.GET_OVERVIEW_LIST_SUCCESS:
      return {
        ...state,
        loadingExecutionSummary: false,
        executionList: action.payload
      };

    case ACTION_TYPES.GET_OVERVIEW_LIST_FAIL:
      return {
        ...state,
        loadingExecutionSummary: false
      };

    case ACTION_TYPES.GET_OVERVIEW_EXECUTION_REQUEST:
      return {
        ...state,
        loadingDetails: true
      };

    case ACTION_TYPES.GET_OVERVIEW_EXECUTION_SUCCESS:
      return {
        ...state,
        loadingDetails: false,
        execution: action.payload
      };

    case ACTION_TYPES.GET_OVERVIEW_EXECUTION_FAIL:
      return {
        ...state,
        loadingDetails: false
      };

    case ACTION_TYPES.GET_IMPORT_SUMMARY_REQUEST:
      return {
        ...state,
        loadingImportSummary: true
      };

    case ACTION_TYPES.GET_IMPORT_SUMMARY_SUCCESS:
      return {
        ...state,
        loadingImportSummary: false,
        importSummaryList: action.payload
      };

    case ACTION_TYPES.GET_IMPORT_SUMMARY_FAIL:
      return {
        ...state,
        loadingImportSummary: false
      };

      case ACTION_TYPES.GET_QUEUE_SUMMARY_REQUEST:
      return {
        ...state,
        loadingQueue: true
      };

    case ACTION_TYPES.GET_QUEUE_SUMMARY_SUCCESS:
      return {
        ...state,
        loadingQueue: false,
        queueList: action.payload
      };

    case ACTION_TYPES.GET_QUEUE_SUMMARY_FAIL:
      return {
        ...state,
        loadingQueue: false
      };

    case ACTION_TYPES.RESET_OVERVIEW_LIST:
      return initialState;

    case ACTION_TYPES.RESET_OVERVIEW_EXECUTION:
      return initialState;

    default:
      return state;
  }
};
