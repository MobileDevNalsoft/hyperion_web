import service from '../services/settings-service';

export const GET_SQL_SETTINGS_REQUEST = 'GET_SQL_SETTINGS_REQUEST';
export const GET_SQL_SETTINGS_SUCCESS = 'GET_SQL_SETTINGS_SUCCESS';
export const GET_SQL_SETTINGS_FAIL = 'GET_SQL_SETTINGS_FAIL';

export const GET_GENERAL_SETTINGS_REQUEST = 'GET_GENERAL_SETTINGS_REQUEST';
export const GET_GENERAL_SETTINGS_SUCCESS = 'GET_GENERAL_SETTINGS_SUCCESS';
export const GET_GENERAL_SETTINGS_FAIL = 'GET_GENERAL_SETTINGS_FAIL';

export const GET_ENV_SETTINGS_REQUEST = 'GET_ENV_SETTINGS_REQUEST';
export const GET_ENV_SETTINGS_SUCCESS = 'GET_ENV_SETTINGS_SUCCESS';
export const GET_ENV_SETTINGS_FAIL = 'GET_ENV_SETTINGS_FAIL';


export const RESET_SETTINGS = 'RESET_SETTINGS';

export const getSQLSettings = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_SQL_SETTINGS_REQUEST });
        service.getSQLSettings().then(res => {
            dispatch({ type: GET_SQL_SETTINGS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_SQL_SETTINGS_FAIL });
            reject(err);
        })
    });
};

export const saveSQLSettings = (settings) => dispatch => {
    return new Promise((resolve, reject) => {
        service.saveSQLSettings(settings).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const getGeneralSettings = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_GENERAL_SETTINGS_REQUEST });
        service.getGeneralSettings().then(res => {
            dispatch({ type: GET_GENERAL_SETTINGS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_GENERAL_SETTINGS_FAIL });
            reject(err);
        })
    });
};

export const saveGeneralSettings = (settings) => dispatch => {
    return new Promise((resolve, reject) => {
        service.saveGeneralSettings(settings).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const getEnvironmentSettings = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_ENV_SETTINGS_REQUEST });
        service.getEnvironmentSettings().then(res => {
            dispatch({ type: GET_ENV_SETTINGS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_ENV_SETTINGS_FAIL });
            reject(err);
        })
    });
};

export const saveEnvironmentSettings = (settings) => dispatch => {
    return new Promise((resolve, reject) => {
        service.saveEnvironmentSettings(settings).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const resetSettings = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: RESET_SETTINGS });
    });
};
