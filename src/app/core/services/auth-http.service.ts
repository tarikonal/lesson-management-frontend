import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { environment } from 'src/environments/environment';
import { AuthModel } from '../models/auth.model';
import { UserModel } from '../models/user.model';

const API_USERS_URL = `${environment.backendUrl}Account/login`;

@Injectable({
    providedIn: 'root',
})
export class AuthHTTPService {
    constructor(private http: HttpClient) {}

    // public methods
    login(username: string, password: string): Observable<any> {
        return this.http.post<AuthModel>(`${API_USERS_URL}`, {
            username,
            password,
        });
    }

    getUserByToken(token: string): Observable<any | undefined> {
        const user = localStorage.getItem('currentUser');

        if (!user) {
            return of(undefined);
        }

        try {
            const parsedUser = JSON.parse(user);
            const userModel = new UserModel();
            userModel.username = parsedUser.username || parsedUser.Username || parsedUser;
            userModel.fullname = parsedUser.username || parsedUser.Username || parsedUser;
            userModel.firstname = parsedUser.username || parsedUser.Username || parsedUser;
            userModel.lastname = '';
            userModel.authToken = token;
            return of(userModel);
        } catch {
            const userModel = new UserModel();
            userModel.username = user;
            userModel.fullname = user;
            userModel.firstname = user;
            userModel.lastname = '';
            userModel.authToken = token;
            return of(userModel);
        }
    }
}
