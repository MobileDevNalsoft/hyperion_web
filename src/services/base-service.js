import axios from 'axios';

class BaseService {
  constructor() {
    this.baseUrl = "https://fd-analytics.americana-food.com:8443/api/";

    axios.interceptors.request.use(function (config) {
      config.headers.common['x-access-token'] = localStorage.getItem('token');
      return config;
    }, function (error) {
      return Promise.reject(error);
    });

    axios.interceptors.response.use(function (response) {
      return response;
    }, function (error) {
      // if (error.response.status === 401)
      //   window.location.replace('/auth/login');
      return Promise.reject(error);
    });
  }

  getData(path) {
    let url = `${this.baseUrl}${path}`;
    return axios.get(`${url}`);
  }

  postData(path, data) {
    let url = `${this.baseUrl}${path}`;
    return axios.post(`${url}`, data);
  }

  putData(path, data) {
    let url = `${this.baseUrl}${path}`;
    return axios.put(`${url}`, data);
  }

  deleteData(path) {
    let url = `${this.baseUrl}${path}`;
    return axios.delete(`${url}`);
  }
}

export default (new BaseService());
