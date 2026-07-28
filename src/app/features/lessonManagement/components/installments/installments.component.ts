import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { InstallmentService } from '../../services/installment.service';
import { ReminderService } from '../../services/reminder.service';
import { InstallmentDto } from '../../models/installmentDto';

@Component({
    selector: 'app-installments',
    templateUrl: './installments.component.html',
})
export class InstallmentsComponent implements OnInit {
    overdueInstallments: InstallmentDto[] = [];
    upcomingInstallments: InstallmentDto[] = [];
    
    upcomingDays: number = 30;
    loadingOverdue: boolean = false;
    loadingUpcoming: boolean = false;
    sendingReminders: boolean = false;

    activeTab: number = 0;

    constructor(
        private installmentService: InstallmentService,
        private reminderService: ReminderService,
        private messageService: MessageService
    ) {}

    ngOnInit(): void {
        this.getOverdue();
        this.getUpcoming();
    }

    getOverdue() {
        this.loadingOverdue = true;
        this.installmentService.getOverdueInstallments().subscribe({
            next: (data) => {
                this.overdueInstallments = data;
                this.loadingOverdue = false;
            },
            error: (err) => {
                console.error(err);
                this.loadingOverdue = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Gecikmiş taksitler yüklenirken hata oluştu.'
                });
            }
        });
    }

    getUpcoming() {
        this.loadingUpcoming = true;
        this.installmentService.getUpcomingInstallments(this.upcomingDays).subscribe({
            next: (data) => {
                this.upcomingInstallments = data;
                this.loadingUpcoming = false;
            },
            error: (err) => {
                console.error(err);
                this.loadingUpcoming = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Yaklaşan taksitler yüklenirken hata oluştu.'
                });
            }
        });
    }

    sendOverdueReminders() {
        this.sendingReminders = true;
        this.reminderService.sendOverdueReminders().subscribe({
            next: (res) => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: res.message || 'Ödeme hatırlatmaları başarıyla tetiklendi.'
                });
                this.sendingReminders = false;
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: err.error || err.message
                });
                this.sendingReminders = false;
            }
        });
    }
}
