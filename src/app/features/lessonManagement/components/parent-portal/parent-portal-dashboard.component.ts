import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ParentPortalService } from '../../services/parent-portal.service';

@Component({
    selector: 'app-parent-portal-dashboard',
    templateUrl: './parent-portal-dashboard.component.html',
})
export class ParentPortalDashboardComponent implements OnInit {
    children: any[] = [];
    installments: any[] = [];
    payments: any[] = [];

    loading: boolean = false;
    parentName: string = '';

    totalOutstanding: number = 0;
    totalPaid: number = 0;

    constructor(
        private portalService: ParentPortalService,
        private messageService: MessageService,
        private router: Router
    ) {}

    isSimulation: boolean = false;

    ngOnInit(): void {
        this.isSimulation = localStorage.getItem('userRole') !== 'Parent';
        
        if (this.isSimulation) {
            this.parentName = 'Simüle Veli (Örnek Veli)';
            this.loadSimulatedData();
        } else {
            this.parentName = localStorage.getItem('currentUser') || 'Sayın Veli';
            this.loadDashboardData();
        }
    }

    loadSimulatedData() {
        this.loading = true;
        this.children = [
            { studentName: 'Demir Yılmaz (Simüle)', relationshipType: 2, isFinancialResponsible: true },
            { studentName: 'Derin Yılmaz (Simüle)', relationshipType: 2, isFinancialResponsible: false }
        ];

        this.payments = [
            { studentName: 'Demir Yılmaz (Simüle)', lessonName: 'Genel İngilizce - A1', paymentDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), paymentMethod: 4, amount: 1500, transactionReference: 'SPOS-98471' },
            { studentName: 'Derin Yılmaz (Simüle)', lessonName: 'Pratik Odaklı İngilizce - Starter', paymentDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), paymentMethod: 2, amount: 2000, transactionReference: 'POS-10492' }
        ];
        this.totalPaid = this.payments.reduce((sum, p) => sum + (p.amount || 0), 0);

        const storedSimInstallments = localStorage.getItem('simulated_installments');
        if (storedSimInstallments) {
            this.installments = JSON.parse(storedSimInstallments);
        } else {
            this.installments = [
                { id: 9991, studentName: 'Demir Yılmaz (Simüle)', lessonName: 'Genel İngilizce - A1', dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), amount: 1500, paidAmount: 0, status: 1 },
                { id: 9992, studentName: 'Derin Yılmaz (Simüle)', lessonName: 'Pratik Odaklı İngilizce - Starter', dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), amount: 2000, paidAmount: 0, status: 4 }
            ];
            localStorage.setItem('simulated_installments', JSON.stringify(this.installments));
        }
        
        this.totalOutstanding = this.installments.reduce((sum, i) => sum + (i.amount - i.paidAmount), 0);
        this.loading = false;
    }

    loadDashboardData() {
        this.loading = true;
        
        // Fetch children
        this.portalService.getMyChildren().subscribe({
            next: (data) => {
                this.children = data;
            },
            error: (err) => console.error(err)
        });

        // Fetch payments
        this.portalService.getMyPayments().subscribe({
            next: (data) => {
                this.payments = data;
                this.totalPaid = this.payments.reduce((sum, p) => sum + (p.amount || 0), 0);
            },
            error: (err) => console.error(err)
        });

        // Fetch installments
        this.portalService.getMyInstallments().subscribe({
            next: (data) => {
                this.installments = data;
                this.totalOutstanding = this.installments.reduce((sum, i) => sum + (i.amount - i.paidAmount), 0);
                this.loading = false;
            },
            error: (err) => {
                console.error(err);
                this.loading = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Portal verileri yüklenirken bir hata oluştu.'
                });
            }
        });
    }


    getRelationshipLabel(type?: number): string {
        switch (type) {
            case 1: return 'Anne';
            case 2: return 'Baba';
            case 3: return 'Veli / Vasi';
            default: return 'Diğer';
        }
    }

    getInstallmentStatusLabel(status?: number): string {
        switch (status) {
            case 1: return 'Bekliyor';
            case 2: return 'Ödendi';
            case 3: return 'Kısmi Ödendi';
            case 4: return 'Gecikmede';
            default: return 'Bilinmiyor';
        }
    }

    getInstallmentStatusColor(status?: number): string {
        switch (status) {
            case 1: return 'text-gray-600 bg-gray-50 border-gray-200';
            case 2: return 'text-green-700 bg-green-50 border-green-200';
            case 3: return 'text-orange-700 bg-orange-50 border-orange-200';
            case 4: return 'text-red-700 bg-red-50 border-red-200';
            default: return '';
        }
    }

    getPaymentMethodLabel(method?: number): string {
        switch (method) {
            case 1: return 'Nakit';
            case 2: return 'Kredi Kartı';
            case 3: return 'Havale/EFT';
            case 4: return 'Sanal POS';
            default: return 'Diğer';
        }
    }

    goToPayment() {
        this.router.navigate(['/lessonManagement/parent-portal/pay']);
    }
}
