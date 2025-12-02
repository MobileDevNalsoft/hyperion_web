import BaseService from './base-service';

const path = "nwcexport";

class NWCExportService {
  isThereAnyProcess() {
    return BaseService.getData(`${path}/checkStatus`);
  }

  getTimelineEvents() {
    return BaseService.getData(`${path}`);
  }

  startProcess(data) {
    return BaseService.postData(`${path}/startProcess`, data);
  }

  stopProcess(data) {
    return BaseService.postData(`${path}/stopProcess`, data);
  }
}



export default (new NWCExportService());
