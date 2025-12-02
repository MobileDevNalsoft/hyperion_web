import BaseService from './base-service';

const path = "overview";

class OverviewService {
  getList() {
    return BaseService.getData(`${path}`);
  }

  getListByFilter(filter) {
    return BaseService.getData(`${path}/filter${filter}`);
  }

  getExecution(execId) {
    return BaseService.getData(`${path}/logs/${execId}`);
  }

  getImportSummaryList() {
    return BaseService.getData(`${path}/import`);
  }

  getQueueSummaryList() {
    return BaseService.getData(`${path}/queue`);
  }
}

export default (new OverviewService());
