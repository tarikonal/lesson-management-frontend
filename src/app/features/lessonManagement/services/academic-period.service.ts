import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ControllerDataService } from 'src/app/shared/layout/services/api/controller-data.service';

@Injectable({
    providedIn: 'root'
})
export class AcademicPeriodService extends ControllerDataService {
    constructor(http: HttpClient) {
        super(http);
        this.setControllerName("AcademicPeriods");
    }
}
