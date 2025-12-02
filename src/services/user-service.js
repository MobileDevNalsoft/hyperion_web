import BaseService from './base-service';

const path = "users";

class UserService {
  get(id) {
    return BaseService.getData(`${path}/${id}`);
  }

  login(data) {
    return BaseService.postData(`${path}/login`, data);
  }

  authorize() {
    return BaseService.getData(`${path}/authorize`);
  }

  getUsers() {
    return BaseService.getData(`${path}/list`);
  }

  addUser(data) {
    return BaseService.postData(`${path}/create`, data);
  }

  editUser(data) {
    return BaseService.putData(`${path}/edit`, data);
  }

  deleteUser(userId) {
    return BaseService.deleteData(`${path}/delete/${userId}`);
  }
}

export default (new UserService());
