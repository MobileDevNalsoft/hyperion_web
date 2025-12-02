import service from '../services/hp-service';
import entityService from '../services/entity-service';

export const HP_IS_THERE_ANY_PROCESS_REQUEST = 'HP_IS_THERE_ANY_PROCESS_REQUEST';
export const HP_IS_THERE_ANY_PROCESS_SUCCESS = 'HP_IS_THERE_ANY_PROCESS_SUCCESS';
export const HP_IS_THERE_ANY_PROCESS_FAIL = 'HP_IS_THERE_ANY_PROCESS_FAIL';

export const HP_GET_TIMELINE_EVENTS_REQUEST = 'HP_GET_TIMELINE_EVENTS_REQUEST';
export const HP_GET_TIMELINE_EVENTS_SUCCESS = 'HP_GET_TIMELINE_EVENTS_SUCCESS';
export const HP_GET_TIMELINE_EVENTS_FAIL = 'HP_GET_TIMELINE_EVENTS_FAIL';

export const HP_GET_ENTITIES_REQUEST = 'HP_GET_ENTITIES_REQUEST';
export const HP_GET_ENTITIES_SUCCESS = 'HP_GET_ENTITIES_SUCCESS';
export const HP_GET_ENTITIES_FAIL = 'HP_GET_ENTITIES_FAIL';

export const HP_RESET_TIMELINE_EVENTS = 'HP_RESET_TIMELINE_EVENTS';

export const isThereAnyHPProcess = () => dispatch => {
    return new Promise((resolve, reject) => {
        service.isThereAnyProcess().then(res => {
            dispatch({ type: HP_IS_THERE_ANY_PROCESS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const getHPTimelineEvents = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: HP_GET_TIMELINE_EVENTS_REQUEST });
        service.getTimelineEvents().then(res => {
            dispatch({ type: HP_GET_TIMELINE_EVENTS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: HP_GET_TIMELINE_EVENTS_FAIL });
            reject(err);
        })
    });
};

export const startHPProcess = (values) => dispatch => {
    return new Promise((resolve, reject) => {
        service.startProcess(values).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const getAllEntities = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: HP_GET_ENTITIES_REQUEST });
        entityService.getAllEntities().then(res => {
            dispatch({ type: HP_GET_ENTITIES_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: HP_GET_ENTITIES_FAIL });
            reject(err);
        })
    });
};

export const getEntitiesByUser = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: HP_GET_ENTITIES_REQUEST });
        entityService.getEntitiesByUser().then(res => {
            dispatch({ type: HP_GET_ENTITIES_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: HP_GET_ENTITIES_FAIL });
            reject(err);
        })
    });
};

export const resetHPTimelineEvents = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: HP_RESET_TIMELINE_EVENTS });
    });
};

export const stopImportProcess = (data) => () => {
    return new Promise((resolve, reject) => {
        service.stopProcess(data).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};
