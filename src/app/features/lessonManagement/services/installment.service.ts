import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ControllerDataService } from 'src/app/shared/layout/services/api/controller-data.service';

@Injectable({
    providedIn: 'root'
})
export class InstallmentService extends ControllerDataService {
    constructor(http: HttpClient) {
        super(http);
        this.setControllerName("Installments");
    }

    getOverdueInstallments(): Observable<any> {
        return this.get(this.getControllerName() + 'GetOverdueAsync');
    }

    getUpcomingInstallments(days: number): Observable<any> {
        return this.get(this.getControllerName() + 'GetUpcomingAsync/' + days);
    }

    getPlanInstallments(planId: any): Observable<any> {
        return this.get(this.getControllerName() + 'GetByPlanAsync/' + planId);
    }
}
