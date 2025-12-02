import service from '../services/pl-service';

export const PL_IS_THERE_ANY_PROCESS_REQUEST = 'PL_IS_THERE_ANY_PROCESS_REQUEST';
export const PL_IS_THERE_ANY_PROCESS_SUCCESS = 'PL_IS_THERE_ANY_PROCESS_SUCCESS';
export const PL_IS_THERE_ANY_PROCESS_FAIL = 'PL_IS_THERE_ANY_PROCESS_FAIL';

export const PL_GET_TIMELINE_EVENTS_REQUEST = 'PL_GET_TIMELINE_EVENTS_REQUEST';
export const PL_GET_TIMELINE_EVENTS_SUCCESS = 'PL_GET_TIMELINE_EVENTS_SUCCESS';
export const PL_GET_TIMELINE_EVENTS_FAIL = 'PL_GET_TIMELINE_EVENTS_FAIL';

export const PL_RESET_TIMELINE_EVENTS = 'PL_RESET_TIMELINE_EVENTS';

export const isThereAnyPLProcess = () => dispatch => {
    return new Promise((resolve, reject) => {
        service.isThereAnyProcess().then(res => {
            dispatch({ type: PL_IS_THERE_ANY_PROCESS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const getPLTimelineEvents = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: PL_GET_TIMELINE_EVENTS_REQUEST });
        service.getTimelineEvents().then(res => {
            dispatch({ type: PL_GET_TIMELINE_EVENTS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: PL_GET_TIMELINE_EVENTS_FAIL });
            reject(err);
        })
    });
};

export const startPLProcess = (values) => dispatch => {
    return new Promise((resolve, reject) => {
        service.startProcess(values).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};


export const resetPLTimelineEvents = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: PL_RESET_TIMELINE_EVENTS });
    });
};

export const stopPLProcess = (data) => () => {
    return new Promise((resolve, reject) => {
        service.stopProcess(data).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};
