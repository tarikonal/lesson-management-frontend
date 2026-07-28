import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ParentPortalService } from '../../services/parent-portal.service';

@Component({
    selector: 'app-parent-portal-pay',
    templateUrl: './parent-portal-pay.component.html',
})
export class ParentPortalPayComponent implements OnInit {
    installments: any[] = [];
    selectedInstallments: any[] = [];
    
    loading: boolean = false;
    paying: boolean = false;
    
    // Credit Card Fields
    cardHolderName: string = '';
    cardNumber: string = '';
    expMonth: string = '';
    expYear: string = '';
    cvv: string = '';

    // Result State
    paymentSuccess: boolean = false;
    paymentResultMsg: string = '';
    transactionId: string = '';
    showResult: boolean = false;

    constructor(
        private portalService: ParentPortalService,
        private messageService: MessageService,
        private router: Router
    ) {}

    isSimulation: boolean = false;

    ngOnInit(): void {
        this.isSimulation = localStorage.getItem('userRole') !== 'Parent';
        this.getUnpaidInstallments();
    }

    getUnpaidInstallments() {
        this.loading = true;
        if (this.isSimulation) {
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
            this.selectedInstallments = [];
            this.loading = false;
        } else {
            this.portalService.getMyInstallments().subscribe({
                next: (data) => {
                    this.installments = data;
                    this.selectedInstallments = [];
                    this.loading = false;
                },
                error: (err) => {
                    console.error(err);
                    this.loading = false;
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: 'Taksitleriniz yüklenirken hata oluştu.'
                    });
                }
            });
        }
    }


    getSelectedTotal(): number {
        return this.selectedInstallments.reduce((sum, item) => sum + (item.amount - item.paidAmount), 0);
    }

    pay() {
        if (this.selectedInstallments.length === 0) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Uyarı',
                detail: 'Lütfen ödenecek en az bir taksit seçin.'
            });
            return;
        }

        if (!this.cardHolderName || !this.cardNumber || !this.expMonth || !this.expYear || !this.cvv) {
            this.messageService.add({
                severity: 'error',
                summary: 'Hata',
                detail: 'Lütfen kart bilgilerini eksiksiz doldurun.'
            });
            return;
        }

        this.paying = true;

        if (this.isSimulation) {
            setTimeout(() => {
                this.paying = false;
                this.paymentSuccess = true;
                this.paymentResultMsg = 'Simüle Ödeme başarıyla tahsil edildi.';
                this.transactionId = 'SIM-TRANS-' + Math.floor(100000 + Math.random() * 900000);
                this.showResult = true;

                this.messageService.add({
                    severity: 'success',
                    summary: 'Ödeme Başarılı (Simüle)',
                    detail: 'Simüle Ödeme başarıyla tahsil edildi.'
                });

                // Clear inputs
                this.cardHolderName = '';
                this.cardNumber = '';
                this.expMonth = '';
                this.expYear = '';
                this.cvv = '';

                // Remove selected installments from the simulated list in storage
                const selectedIds = this.selectedInstallments.map(si => si.id);
                this.installments = this.installments.filter(i => !selectedIds.includes(i.id));
                localStorage.setItem('simulated_installments', JSON.stringify(this.installments));

                this.selectedInstallments = [];
            }, 1200);
            return;
        }

        // Build payload
        const payload = {
            installmentIds: this.selectedInstallments.map(i => i.id),
            cardHolderName: this.cardHolderName,
            cardNumber: this.cardNumber.replace(/\s+/g, ''),
            expMonth: this.expMonth,
            expYear: this.expYear,
            cvv: this.cvv,
            amount: this.getSelectedTotal()
        };

        this.portalService.payOnline(payload).subscribe({
            next: (res) => {
                this.paying = false;
                this.paymentSuccess = res.success;
                this.paymentResultMsg = res.message;
                this.transactionId = res.transactionId || '';
                this.showResult = true;

                if (res.success) {
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Ödeme Başarılı',
                        detail: res.message
                    });
                    // Clear inputs
                    this.cardHolderName = '';
                    this.cardNumber = '';
                    this.expMonth = '';
                    this.expYear = '';
                    this.cvv = '';
                    
                    // Reload list
                    this.getUnpaidInstallments();
                } else {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Ödeme Başarısız',
                        detail: res.message
                    });
                }
            },
            error: (err) => {
                this.paying = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: err.error || 'Ödeme işlemi sırasında ağ veya sistem hatası oluştu.'
                });
            }
        });
    }

    finishPaymentFlow() {
        this.showResult = false;
        if (this.paymentSuccess) {
            this.router.navigate(['/lessonManagement/parent-portal/dashboard']);
        }
    }

    goBack() {
        this.router.navigate(['/lessonManagement/parent-portal/dashboard']);
    }
}
