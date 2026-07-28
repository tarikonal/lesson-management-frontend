import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ControllerDataService } from 'src/app/shared/layout/services/api/controller-data.service';

@Injectable({
    providedIn: 'root'
})
export class ParentPortalService extends ControllerDataService {
    constructor(http: HttpClient) {
        super(http);
        this.setControllerName("ParentPortal");
    }

    getProfile(): Observable<any> {
        return this.get(this.getControllerName() + 'ProfileAsync');
    }

    getMyChildren(): Observable<any> {
        return this.get(this.getControllerName() + 'MyChildrenAsync');
    }

    getMyPayments(): Observable<any> {
        return this.get(this.getControllerName() + 'MyPaymentsAsync');
    }

    getMyInstallments(): Observable<any> {
        return this.get(this.getControllerName() + 'MyInstallmentsAsync');
    }

    payOnline(dto: any): Observable<any> {
        return this.post(this.getControllerName() + 'PayOnlineAsync', dto);
    }
}
