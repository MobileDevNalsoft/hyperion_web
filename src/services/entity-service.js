import BaseService from './base-service';

const path = "entities";

class EntityService {
  getAllEntities() {
    return BaseService.getData(`${path}/list`);
  }

  getEntitiesByUser() {
    return BaseService.getData(`${path}/listByUser`);
  }

  addEntity(data) {
    return BaseService.postData(`${path}/create`, data);
  }

  editEntity(entity) {
    return BaseService.putData(`${path}/edit`, entity);
  }

  deleteEntity(entityCode) {
    return BaseService.deleteData(`${path}/delete/${entityCode}`);
  }
}


export default (new EntityService());
