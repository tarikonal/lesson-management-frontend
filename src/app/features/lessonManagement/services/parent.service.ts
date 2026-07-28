import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ControllerDataService } from 'src/app/shared/layout/services/api/controller-data.service';

@Injectable({
    providedIn: 'root'
})
export class ParentService extends ControllerDataService {
    constructor(http: HttpClient) {
        super(http);
        this.setControllerName("Parents");
    }

    searchParents(term: string): Observable<any> {
        return this.get(this.getControllerName() + 'SearchAsync?term=' + encodeURIComponent(term));
    }

    assignStudent(parentId: any, dto: any): Observable<any> {
        return this.post(this.getControllerName() + parentId + '/AssignStudentAsync', dto);
    }

    removeStudent(parentId: any, studentId: any): Observable<any> {
        return this.deleteValue(this.getControllerName() + parentId + '/RemoveStudentAsync/' + studentId);
    }
}
