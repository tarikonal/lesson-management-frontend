import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { AgingReportService } from '../../services/aging-report.service';

@Component({
    selector: 'app-aging-report',
    templateUrl: './aging-report.component.html',
})
export class AgingReportComponent implements OnInit {
    reportData: any[] = [];
    loading: boolean = false;

    // Totals
    totalCurrent: number = 0;
    total1_30: number = 0;
    total31_60: number = 0;
    total61_90: number = 0;
    total90Plus: number = 0;
    totalOverdue: number = 0;
    totalOutstanding: number = 0;

    constructor(
        private agingReportService: AgingReportService,
        private messageService: MessageService
    ) {}

    ngOnInit(): void {
        this.getReport();
    }

    getReport() {
        this.loading = true;
        this.agingReportService.getAgingReport().subscribe({
            next: (data) => {
                this.reportData = data;
                this.calculateTotals();
                this.loading = false;
            },
            error: (err) => {
                console.error(err);
                this.loading = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Gecikmiş ödemeler raporu yüklenirken bir hata oluştu.'
                });
            }
        });
    }

    calculateTotals() {
        this.totalCurrent = 0;
        this.total1_30 = 0;
        this.total31_60 = 0;
        this.total61_90 = 0;
        this.total90Plus = 0;
        this.totalOverdue = 0;
        this.totalOutstanding = 0;

        for (const item of this.reportData) {
            this.totalCurrent += item.current || 0;
            this.total1_30 += item.days1_30 || 0;
            this.total31_60 += item.days31_60 || 0;
            this.total61_90 += item.days61_90 || 0;
            this.total90Plus += item.days90Plus || 0;
            this.totalOverdue += item.totalOverdue || 0;
            this.totalOutstanding += item.totalOutstanding || 0;
        }
    }
}
