import { Component, OnDestroy, OnInit } from '@angular/core';
import { LayoutService } from 'src/app/shared/layout/services/app.layout.service';
import { CrmDashboardService } from '../../../lessonManagement/services/crm-dashboard.service';
import { Subscription } from 'rxjs';
import { MessageService } from 'primeng/api';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, OnDestroy {
    stats: any = {
        totalStudents: 0,
        activeEnrollments: 0,
        monthlyRevenue: 0,
        totalOutstanding: 0,
        overdueAmount: 0,
        overdueInstallmentCount: 0,
        collectionRate: 0,
        upcomingInstallments: [],
        agingSummary: [],
        monthlyRevenueChart: []
    };
    loading: boolean = false;
    subscription: Subscription;

    // Chart Data
    revenueChartData: any;
    revenueChartOptions: any;

    agingChartData: any;
    agingChartOptions: any;

    constructor(
        public layoutService: LayoutService,
        private crmDashboardService: CrmDashboardService,
        private messageService: MessageService
    ) {
        this.subscription = this.layoutService.configUpdate$.subscribe(() => {
            this.initCharts();
        });
    }

    ngOnInit() {
        this.getDashboardStats();
    }

    getDashboardStats() {
        this.loading = true;
        this.crmDashboardService.getCrmStats().subscribe({
            next: (data: any) => {
                this.stats = data;
                this.initCharts();
                this.loading = false;
            },
            error: (err: any) => {
                console.error(err);
                this.loading = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Gösterge paneli verileri yüklenemedi.'
                });
            }
        });
    }

    initCharts() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color') || '#495057';
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary') || '#6c757d';
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border') || '#dee2e6';

        // 1. Monthly Revenue Chart (Bar Chart)
        const revenueLabels = this.stats.monthlyRevenueChart?.map((item: any) => item.monthName) || [];
        const revenueValues = this.stats.monthlyRevenueChart?.map((item: any) => item.amount) || [];

        this.revenueChartData = {
            labels: revenueLabels,
            datasets: [
                {
                    label: 'Aylık Tahsilat Tutarı (TL)',
                    backgroundColor: documentStyle.getPropertyValue('--blue-500') || '#3B82F6',
                    borderColor: documentStyle.getPropertyValue('--blue-500') || '#3B82F6',
                    data: revenueValues
                }
            ]
        };

        this.revenueChartOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        };

        // 2. Aging Summary Chart (Doughnut Chart)
        const agingLabels = this.stats.agingSummary?.map((item: any) => item.bucketName) || [];
        const agingValues = this.stats.agingSummary?.map((item: any) => item.amount) || [];

        this.agingChartData = {
            labels: agingLabels,
            datasets: [
                {
                    data: agingValues,
                    backgroundColor: [
                        documentStyle.getPropertyValue('--blue-500') || '#3B82F6',
                        documentStyle.getPropertyValue('--yellow-500') || '#F59E0B',
                        documentStyle.getPropertyValue('--orange-500') || '#EF4444',
                        documentStyle.getPropertyValue('--red-500') || '#DC2626',
                        documentStyle.getPropertyValue('--red-700') || '#991B1B'
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--blue-400') || '#60A5FA',
                        documentStyle.getPropertyValue('--yellow-400') || '#FBBF24',
                        documentStyle.getPropertyValue('--orange-400') || '#F87171',
                        documentStyle.getPropertyValue('--red-400') || '#F87171',
                        documentStyle.getPropertyValue('--red-600') || '#B91C1C'
                    ]
                }
            ]
        };

        this.agingChartOptions = {
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        color: textColor
                    }
                }
            }
        };
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}
