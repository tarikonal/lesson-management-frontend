import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutService } from '../../services/app.layout.service';
import { CurrentUser } from 'src/app/core/models/current-user.model';


@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
})
export class AppTopbarComponent {
    @ViewChild('menuButton') menuButton!: ElementRef;

    @ViewChild('mobileMenuButton') mobileMenuButton!: ElementRef;
    user = new CurrentUser();

    constructor(
        public layoutService: LayoutService,
        public el: ElementRef,
        private router: Router
    ) {}

    activeItem!: number;

    get mobileTopbarActive(): boolean {
        return this.layoutService.state.topbarMenuActive;
    }

    get getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        if (!userStr) return '';
        try {
            const userObj = JSON.parse(userStr);
            return userObj.username || userObj.Username || userStr;
        } catch {
            return userStr;
        }
    }
    
    get getTitle() {
        const userStr = localStorage.getItem('currentUser');
        if (!userStr) return '';
        try {
            const userObj = JSON.parse(userStr);
            return userObj.title || userObj.username || '';
        } catch {
            return userStr;
        }
    }

    logout() {
        localStorage.clear();
        this.router.navigate(['/auth/login2']);
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }

    onMobileTopbarMenuButtonClick() {
        this.layoutService.onTopbarMenuToggle();
    }
}
