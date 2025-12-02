import service from '../services/user-service';

const md5 = require('md5');
export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAIL = 'LOGIN_FAIL';

export const AUTHORIZE_REQUEST = 'AUTHORIZE_REQUEST';
export const AUTHORIZE_SUCCESS = 'AUTHORIZE_SUCCESS';
export const AUTHORIZE_FAIL = 'AUTHORIZE_FAIL';

export const login = (user) => dispatch => {
    let _user = JSON.parse(JSON.stringify(user));
    _user.password = md5(md5(_user.password));
    return new Promise((resolve, reject) => {
        dispatch({type: LOGIN_REQUEST});
        service.login(_user).then(res => {
            dispatch({type: LOGIN_SUCCESS});
            resolve(res.data);
        }).catch(err => {
            dispatch({type: LOGIN_FAIL});
            reject(err);
        })
    });
};


export const authorize = () => dispatch => {
    let token = localStorage.getItem('token');
    return new Promise((resolve, reject) => {
        dispatch({type: AUTHORIZE_REQUEST});
        service.authorize(token).then(res => {
            dispatch({type: AUTHORIZE_SUCCESS, payload: res.data});
            resolve(res.data);
        }).catch(err => {
            dispatch({type: AUTHORIZE_FAIL});
            reject(err);
        })
    });
};
