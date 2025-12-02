import service from '../services/user-service';

export const GET_USERS_SETTINGS_REQUEST = 'GET_USERS_SETTINGS_REQUEST';
export const GET_USERS_SETTINGS_SUCCESS = 'GET_USERS_SETTINGS_SUCCESS';
export const GET_USERS_SETTINGS_FAIL = 'GET_USERS_SETTINGS_FAIL';

export const RESET_SETTINGS = 'RESET_SETTINGS';

export const getUsers = () => dispatch => {
    return new Promise((resolve, reject) => {
        dispatch({ type: GET_USERS_SETTINGS_REQUEST });
        service.getUsers().then(res => {
            dispatch({ type: GET_USERS_SETTINGS_SUCCESS, payload: res.data });
            resolve(res.data);
        }).catch(err => {
            dispatch({ type: GET_USERS_SETTINGS_FAIL });
            reject(err);
        })
    });
};

export const addUser = (user) => () => {
    return new Promise((resolve, reject) => {
        service.addUser(user).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const editUser = (user) => () => {
    return new Promise((resolve, reject) => {
        service.editUser(user).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};


export const deleteUser = (userId) => () => {
    return new Promise((resolve, reject) => {
        service.deleteUser(userId).then(res => {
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
