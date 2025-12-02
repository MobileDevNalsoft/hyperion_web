import BaseService from './base-service';

const path = "settings";

class SettingsService {
  getSQLSettings() {
    return BaseService.getData(`${path}/sql`);
  }

  getGeneralSettings() {
    return BaseService.getData(`${path}/general`);
  }

  saveSQLSettings(data) {
    return BaseService.postData(`${path}/sql/edit`, { data: data } );
  }

  saveGeneralSettings(data) {
    return BaseService.putData(`${path}/general/edit`, data);
  }
}



export default (new SettingsService());
