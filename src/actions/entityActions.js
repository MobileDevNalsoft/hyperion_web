import service from '../services/entity-service';

export const addEntity = (entity) => () => {
    return new Promise((resolve, reject) => {
        service.addEntity(entity).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const editEntity = (entity) => () => {
    return new Promise((resolve, reject) => {
        service.editEntity(entity).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};

export const deleteEntity = (entityCode) => () => {
    return new Promise((resolve, reject) => {
        service.deleteEntity(entityCode).then(res => {
            resolve(res.data);
        }).catch(err => {
            reject(err);
        })
    });
};