import service from '../services/nwc-service';

export const NWC_IS_THERE_ANY_PROCESS_REQUEST = 'NWC_IS_THERE_ANY_PROCESS_REQUEST';
export const NWC_IS_THERE_ANY_PROCESS_SUCCESS = 'NWC_IS_THERE_ANY_PROCESS_SUCCESS';
export const NWC_IS_THERE_ANY_PROCESS_FAIL = 'NWC_IS_THERE_ANY_PROCESS_FAIL';

export const NWC_GET_TIMELINE_EVENTS_REQUEST = 'NWC_GET_TIMELINE_EVENTS_REQUEST';
export const NWC_GET_TIMELINE_EVENTS_SUCCESS = 'NWC_GET_TIMELINE_EVENTS_SUCCESS';
export const NWC_GET_TIMELINE_EVENTS_FAIL = 'NWC_GET_TIMELINE_EVENTS_FAIL';

export const NWC_RESET_TIMELINE_EVENTS = 'NWC_RESET_TIMELINE_EVENTS';

export const isThereAnyNWCProcess = () => dispatch => {
    return new Promise((resolve, reject) => {
        service.isThereAnyProcess().then(res => {
            dispatch({ type: NWC_IS_THERE_ANY_PROCESS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const getNWCTimelineEvents = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: NWC_GET_TIMELINE_EVENTS_REQUEST });
        service.getTimelineEvents().then(res => {
            dispatch({ type: NWC_GET_TIMELINE_EVENTS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: NWC_GET_TIMELINE_EVENTS_FAIL });
            reject(err);
        })
    });
};

export const startNWCProcess = (values) => dispatch => {
    return new Promise((resolve, reject) => {
        service.startProcess(values).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const resetNWCTimelineEvents = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: NWC_RESET_TIMELINE_EVENTS });
    });
};

export const stopNWCProcess = (data) => () => {
    return new Promise((resolve, reject) => {
        service.stopProcess(data).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};
