import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ControllerDataService } from 'src/app/shared/layout/services/api/controller-data.service';

@Injectable({
    providedIn: 'root'
})
export class AgingReportService extends ControllerDataService {
    constructor(http: HttpClient) {
        super(http);
        this.setControllerName("CrmReports");
    }

    getAgingReport(): Observable<any> {
        return this.get(this.getControllerName() + 'GetAgingReportAsync');
    }
}
