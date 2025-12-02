import service from '../services/overview-service';

export const GET_OVERVIEW_LIST_REQUEST = 'GET_OVERVIEW_LIST_REQUEST';
export const GET_OVERVIEW_LIST_SUCCESS = 'GET_OVERVIEW_LIST_SUCCESS';
export const GET_OVERVIEW_LIST_FAIL = 'GET_OVERVIEW_LIST_FAIL';

export const GET_OVERVIEW_EXECUTION_REQUEST = 'GET_OVERVIEW_EXECUTION_REQUEST';
export const GET_OVERVIEW_EXECUTION_SUCCESS = 'GET_OVERVIEW_EXECUTION_SUCCESS';
export const GET_OVERVIEW_EXECUTION_FAIL = 'GET_OVERVIEW_EXECUTION_FAIL';

export const GET_IMPORT_SUMMARY_REQUEST = 'GET_IMPORT_SUMMARY_REQUEST';
export const GET_IMPORT_SUMMARY_SUCCESS = 'GET_IMPORT_SUMMARY_SUCCESS';
export const GET_IMPORT_SUMMARY_FAIL = 'GET_IMPORT_SUMMARY_FAIL';

export const GET_QUEUE_SUMMARY_REQUEST = 'GET_QUEUE_SUMMARY_REQUEST';
export const GET_QUEUE_SUMMARY_SUCCESS = 'GET_QUEUE_SUMMARY_SUCCESS';
export const GET_QUEUE_SUMMARY_FAIL = 'GET_QUEUE_SUMMARY_FAIL';

export const RESET_OVERVIEW_LIST = 'RESET_OVERVIEW_LIST';
export const RESET_OVERVIEW_EXECUTION = 'RESET_OVERVIEW_EXECUTION';

export const getOverviewList = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_OVERVIEW_LIST_REQUEST });
        service.getList().then(res => {
            dispatch({ type: GET_OVERVIEW_LIST_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_OVERVIEW_LIST_FAIL });
            reject(err);
        })
    });
};

export const getOverviewListByFilter = (filter) => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_OVERVIEW_LIST_REQUEST });
        service.getListByFilter(filter).then(res => {
            dispatch({ type: GET_OVERVIEW_LIST_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_OVERVIEW_LIST_FAIL });
            reject(err);
        })
    });
};

export const getOverviewExecution = (execId) => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_OVERVIEW_EXECUTION_REQUEST });
        service.getExecution(execId).then(res => {
            dispatch({ type: GET_OVERVIEW_EXECUTION_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_OVERVIEW_EXECUTION_FAIL });
            reject(err);
        })
    });
};

export const getOverviewExecutionWithoutLoading = (execId) => dispatch => {
    return new Promise((resolve, reject) => {
        service.getExecution(execId).then(res => {
            dispatch({ type: GET_OVERVIEW_EXECUTION_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_OVERVIEW_EXECUTION_FAIL });
            reject(err);
        })
    });
};

export const getImportSummaryList = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_IMPORT_SUMMARY_REQUEST });
        service.getImportSummaryList().then(res => {
            dispatch({ type: GET_IMPORT_SUMMARY_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_IMPORT_SUMMARY_FAIL });
            reject(err);
        })
    });
};

export const getQueueSummaryList = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_QUEUE_SUMMARY_REQUEST });
        service.getQueueSummaryList().then(res => {
            dispatch({ type: GET_QUEUE_SUMMARY_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_QUEUE_SUMMARY_FAIL });
            reject(err);
        })
    });
};

export const resetOverviewList = () => dispatch => {
    dispatch({ type: RESET_OVERVIEW_LIST });
};

export const resetOverviewExecution = () => dispatch => {
    dispatch({ type: RESET_OVERVIEW_EXECUTION });
};