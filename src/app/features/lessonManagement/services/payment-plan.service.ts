import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ControllerDataService } from 'src/app/shared/layout/services/api/controller-data.service';

@Injectable({
    providedIn: 'root'
})
export class PaymentPlanService extends ControllerDataService {
    constructor(http: HttpClient) {
        super(http);
        this.setControllerName("PaymentPlans");
    }

    getPlanByEnrollmentId(enrollmentId: any): Observable<any> {
        return this.get(this.getControllerName() + 'GetByEnrollmentIdAsync/' + enrollmentId);
    }

    addCustomPlan(dto: any): Observable<any> {
        return this.post(this.getControllerName() + 'AddCustomAsync', dto);
    }
}
