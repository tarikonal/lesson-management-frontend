import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MenuItem, MessageService } from 'primeng/api';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
// My
//import { AuthService } from 'src/app/core/services/auth.service';
import { AuthService } from 'src/app/shared/layout/services/auth.service';
import { authorizationRequest } from 'src/app/core/models/authorizationRequest';
import { MenuService } from '../../services/menuService';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html',
})
export class AppMenuComponent implements OnInit {
    authData: any;
    authorizationRequest!: authorizationRequest;
    //userName:any;
    model: any[] = [];
    items: BehaviorSubject<MenuItem[]> = new BehaviorSubject<MenuItem[]>([]);
    menus: MenuItem[] = [];
    counter = 0;
    constructor(
        private http: HttpClient,
        private authService: AuthService,
        private router: Router,
        private messageService: MessageService,
        private route: ActivatedRoute,
        private menuService: MenuService
    ) {}
    
    
    async ngOnInit(): Promise<void> {
        console.log('ngOnInit: Başladı');
        
        // Listen to router navigation to rebuild menu on login/logout
        this.router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
                const hasToken = !!localStorage.getItem('accessToken');
                if (hasToken && this.menus.length === 0) {
                    this.createLessonManagementMenu();
                } else if (!hasToken && this.menus.length > 0) {
                    this.menus = [];
                    this.model = [];
                    this.items.next([]);
                }
            }
        });
       
        if (localStorage.getItem('accessToken')) {
            await this.createLessonManagementMenu();
        }
        //await this.setMenu();
       // console.log('ngOnInit: setMenu Tamamlandı');
    }
 
     async delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
      }
    
      //create a menu from my lessonManagement module
     async createLessonManagementMenu(): Promise<void> {
        console.log('createLessonManagementMenu: Başladı');
        
        const role = localStorage.getItem('userRole');
        this.menus = []; // Reset to avoid accumulation
        
        if (role === 'Parent') {
            const parentMenu: MenuItem = {
                label: 'Veli Paneli',
                icon: 'pi pi-user',
                items: [
                    {
                        label: 'Veli Portalı',
                        icon: 'pi pi-home',
                        routerLink: ['/lessonManagement/parent-portal/dashboard']
                    },
                    {
                        label: 'Online Ödeme',
                        icon: 'pi pi-credit-card',
                        routerLink: ['/lessonManagement/parent-portal/pay']
                    }
                ]
            };
            this.menus.push(parentMenu);
        } else {
            const menuItems: MenuItem[] = [
                {
                    label: 'Sözleşme Kayıtları',
                    icon: 'pi pi-file-edit',
                    routerLink: ['/lessonManagement/enrollment']
                },
                {
                    label: 'Ödeme ve Taksit Planları',
                    icon: 'pi pi-credit-card',
                    routerLink: ['/lessonManagement/payment-plan']
                },
                {
                    label: 'Taksit Borç Takibi',
                    icon: 'pi pi-bell',
                    routerLink: ['/lessonManagement/installments']
                },
                {
                    label: 'Ödeme Gecikme Analizi',
                    icon: 'pi pi-chart-bar',
                    routerLink: ['/lessonManagement/aging-report']
                },
                {
                    label: 'Öğrenci Yönetimi',
                    icon: 'pi pi-users',
                    routerLink: ['/lessonManagement/student']
                },
                {
                    label: 'Veli Yönetimi',
                    icon: 'pi pi-user',
                    routerLink: ['/lessonManagement/parent']
                }
            ];

            if (role === 'Admin') {
                menuItems.push(
                    {
                        label: 'Kullanıcı Yönetimi',
                        icon: 'pi pi-key',
                        routerLink: ['/lessonManagement/account']
                    },
                    {
                        label: 'Dersler / Sınıflar',
                        icon: 'pi pi-bookmark',
                        routerLink: ['/lessonManagement/lesson']
                    },
                    {
                        label: 'Şube Tanımları',
                        icon: 'pi pi-building',
                        routerLink: ['/lessonManagement/branch']
                    },
                    {
                        label: 'Sınıf Tanımları',
                        icon: 'pi pi-book',
                        routerLink: ['/lessonManagement/classroom']
                    },
                    {
                        label: 'Kur Ücretleri',
                        icon: 'pi pi-money-bill',
                        routerLink: ['/lessonManagement/level-price']
                    },
                    {
                        label: 'Akademik Dönemler',
                        icon: 'pi pi-calendar',
                        routerLink: ['/lessonManagement/academic-period']
                    }
                );
            }

            menuItems.push({
                label: 'Veli Portalı (Simüle)',
                icon: 'pi pi-external-link',
                routerLink: ['/lessonManagement/parent-portal/dashboard']
            });

            const lessonManagementMenu: MenuItem = {
                label: 'İngiliz Kültür CRM',
                icon: 'pi pi-book',
                items: menuItems
            };
            this.menus.push(lessonManagementMenu);
        }

        this.model = this.menus;
        this.items.next(this.menus);
        console.log('createLessonManagementMenu: Tamamlandı');
    }

    
    // private async getTokens(authorizationRequest: authorizationRequest) {
    //     console.log('getTokens: Başladı');
    //     const tokensObservable = await this.authService.getTokens(authorizationRequest);
    //     tokensObservable.subscribe(
    //         (data) => {
    //             this.authData = data;
    //             console.log('getTokens backend data:'+JSON.stringify(this.authData));
    //             const accessToken = data.data.tokenInfo.accessToken;
    //             const refreshToken = data.data.tokenInfo.refreshToken;
    //             const accessTokenExpiredDate =
    //                 data.data.tokenInfo.accessTokenExpiredDate;
    //             const refreshTokenExpiredDate =
    //                 data.data.tokenInfo.refreshTokenExpiredDate;
    //             const userName = data.data.userName;
     
    //             const currentUser = {
    //                 name: data.adSoyad,
    //                 surname: data.adSoyad,
    //                 title: data.title,
    //             };
    
    //             sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
                
    //             sessionStorage.setItem('userName', userName);
    //             sessionStorage.setItem('accessToken', accessToken);
    //             sessionStorage.setItem('refreshToken', refreshToken);
    //             sessionStorage.setItem('accessTokenExpiredDate', accessTokenExpiredDate);
    //             sessionStorage.setItem('refreshTokenExpiredDate', refreshTokenExpiredDate);

    //             console.log( 'sessionStorage->userName =>'+sessionStorage.getItem('userName'));
    //         },
    //         (error) => {
    //             if (error.status === 401) {
    //                 console.log('Unauthorized: Please provide valid credentials.');
    //                 this.messageService.add({
    //                     severity: 'error',
    //                     summary: 'Hata',
    //                     detail: 'Giriş Sayfasına Yönlendiriliyorsunuz',
    //                 });
    //                 sessionStorage.removeItem('accessToken');
    //                 //sessionStorage.clear();
    //                 window.location.href = 'https://aaa';
    //             } else {
    //                 console.error('app.menu.component=> getTokens => An error occurred:', error);
    //             }
    //         }
    //     );
    //     console.log('getTokens: Tamamlandı');
    // }

    private async getTokens(authorizationRequest: authorizationRequest) {
        console.log('getTokens: Başladı');
        const tokensObservable = await this.authService.getTokens(authorizationRequest);
        tokensObservable.subscribe(
            (data) => {
                this.authData = data;
                console.log('getTokens backend data:'+JSON.stringify(this.authData));
                const accessToken = data.Token;
                //const refreshToken = data.data.tokenInfo.refreshToken;
                // const accessTokenExpiredDate =
                //     data.data.tokenInfo.accessTokenExpiredDate;
                // const refreshTokenExpiredDate =
                //     data.data.tokenInfo.refreshTokenExpiredDate;
                // const userName = data.data.userName;
     
                const currentUser = {
                    name: data.adSoyad,
                    surname: data.adSoyad,
                    title: data.title,
                };
    
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                //sessionStorage.setItem('userName', userName);
                localStorage.setItem('accessToken', accessToken);
                //sessionStorage.setItem('refreshToken', refreshToken);
               //sessionStorage.setItem('accessTokenExpiredDate', accessTokenExpiredDate);
                //sessionStorage.setItem('refreshTokenExpiredDate', refreshTokenExpiredDate);

                console.log( 'sessionStorage->userName =>'+localStorage.getItem('userName'));
                if(this.authData!=null){this.createLessonManagementMenu();}
                
            },
            (error) => {
                if (error.status === 401) {
                    console.log('Unauthorized: Please provide valid credentials.');
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: 'Giriş Sayfasına Yönlendiriliyorsunuz',
                    });
                    localStorage.removeItem('accessToken');
                    //sessionStorage.clear();
                    ///window.location.href = 'https://lessonManagement.tarikonal.com.tr';
                } else {
                    console.error('app.menu.component=> getTokens => An error occurred:', error);
                }
            }
        );
        console.log('getTokens: Tamamlandı');
    }
    
    private async initiliazeTokens(): Promise<void> {
        console.log('initiliazeTokens: Başladı');
    
        await new Promise<void>((resolve, reject) => {
            this.router.events.subscribe((val) => {
                this.route.queryParams.subscribe(async (params) => {
                    // let authCode = params['AuthorizationCode'];
                    // if (!authCode) {
                    //     authCode = '6a6c1759-bbd5-4b04-90e5-3a4bfcc6d2f7';
                    // }
                    if (sessionStorage.getItem('accessToken') === null) {
                       // let refreshToken = sessionStorage.getItem('refreshToken') || '';
    
                        // this.authorizationRequest = new authorizationRequest();
                        // this.authorizationRequest.authorizationCode = authCode;
                        // this.authorizationRequest.refreshToken = refreshToken;
                        // console.log('Auth Request=' + JSON.stringify(this.authorizationRequest));
    
                        try {
                            await this.getTokens(this.authorizationRequest);
                            //await this.delay(4000);
                            console.log('initiliazeTokens: getTokens Tamamlandı');
                        } catch (error) {
                            console.error('Token alma işlemi başarısız:', error);
                            reject(error);
                        }
                    }
                    resolve(); // Tüm asenkron işlemler başarıyla tamamlandı
                });
            });
        });
    
        console.log('initiliazeTokens: Tamamlandı');
    }
    
    
    
}
