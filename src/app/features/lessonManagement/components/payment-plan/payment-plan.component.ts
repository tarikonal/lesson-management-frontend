import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { PaymentPlanService } from '../../services/payment-plan.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { ParentService } from '../../services/parent.service';
import { PaymentService } from '../../services/payment.service';
import { EnrollmentDto } from '../../models/enrollmentDto';
import { PaymentPlanDto, CreatePaymentPlanDto, CreateCustomPaymentPlanDto, CustomInstallmentRequestDto } from '../../models/paymentPlanDto';
import { InstallmentDto } from '../../models/installmentDto';
import { ParentDto } from '../../models/parentDto';

@Component({
    selector: 'app-payment-plan',
    templateUrl: './payment-plan.component.html',
})
export class PaymentPlanComponent implements OnInit {
    enrollmentList: EnrollmentDto[] = [];
    parentList: ParentDto[] = [];
    
    selectedEnrollment?: EnrollmentDto;
    selectedPlan?: PaymentPlanDto;
    
    showCreatePlanDialog: boolean = false;
    showPlanDetailsDialog: boolean = false;
    showRecordPaymentDialog: boolean = false;
    
    // Create Plan Fields
    planMode: 'equal' | 'custom' = 'equal';
    installmentCount: number = 3;
    planStartDate: Date = new Date();
    downPaymentAmount: number = 0;
    
    // Custom Installments Fields
    customInstallments: CustomInstallmentRequestDto[] = [];
    
    // Equal Installments Preview
    previewInstallments: { installmentNumber: number; amount: number; dueDate: Date }[] = [];
    
    // Record Payment Fields
    selectedInstallment?: InstallmentDto;
    paymentAmount: number = 0;
    paymentMethod: number = 1; // Cash
    paymentReference: string = '';
    selectedParentId?: any;
    studentParents: ParentDto[] = [];
    Math = Math;

    paymentMethods = [
        { label: 'Nakit', value: 1 },
        { label: 'Kredi Kartı', value: 2 },
        { label: 'Havale / EFT', value: 3 },
        { label: 'Online / Sanal POS', value: 4 }
    ];

    installmentStatuses = [
        { label: 'Bekliyor', value: 1, color: 'text-gray-600 bg-gray-50 border-gray-200' },
        { label: 'Ödendi', value: 2, color: 'text-green-700 bg-green-50 border-green-200' },
        { label: 'Kısmi Ödendi', value: 3, color: 'text-orange-700 bg-orange-50 border-orange-200' },
        { label: 'Gecikmede', value: 4, color: 'text-red-700 bg-red-50 border-red-200' }
    ];

    constructor(
        private enrollmentService: EnrollmentService,
        private planService: PaymentPlanService,
        private parentService: ParentService,
        private paymentService: PaymentService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getEnrollments();
        this.getParents();
    }

    getEnrollments() {
        this.enrollmentService.getAllAsync().subscribe({
            next: (data) => {
                this.enrollmentList = data;
            },
            error: (err) => {
                console.error(err);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Kayıtlar yüklenirken bir hata oluştu.'
                });
            }
        });
    }

    getParents() {
        this.parentService.getAllAsync().subscribe({
            next: (data) => {
                this.parentList = data;
            }
        });
    }

    openCreatePlan(enrollment: EnrollmentDto) {
        this.selectedEnrollment = enrollment;
        this.planMode = 'equal';
        this.installmentCount = 3;
        this.planStartDate = new Date();
        this.downPaymentAmount = 0;
        this.customInstallments = [{ amount: enrollment.netAmount, dueDate: new Date() }];
        this.calculatePreview();
        this.showCreatePlanDialog = true;
    }

    calculatePreview() {
        if (!this.selectedEnrollment) return;
        
        const netAmount = this.selectedEnrollment.netAmount || 0;
        this.previewInstallments = [];

        if (this.planMode === 'equal') {
            let remainingAmount = netAmount - this.downPaymentAmount;
            let currentNumber = 1;
            let currentDueDate = new Date(this.planStartDate);

            // Add downpayment if specified
            if (this.downPaymentAmount > 0) {
                this.previewInstallments.push({
                    installmentNumber: currentNumber++,
                    amount: Number(this.downPaymentAmount.toFixed(2)),
                    dueDate: new Date(currentDueDate)
                });
            }

            if (remainingAmount > 0 && this.installmentCount > 0) {
                const count = this.downPaymentAmount > 0 ? this.installmentCount - 1 : this.installmentCount;
                if (count > 0) {
                    const installmentValue = Number((remainingAmount / count).toFixed(2));
                    let totalAllocated = 0;

                    for (let i = 0; i < count; i++) {
                        // Advance month for subsequent installments
                        if (i > 0 || this.downPaymentAmount > 0) {
                            currentDueDate = new Date(currentDueDate.setMonth(currentDueDate.getMonth() + 1));
                        }

                        let amount = installmentValue;
                        if (i === count - 1) {
                            amount = Number((remainingAmount - totalAllocated).toFixed(2));
                        } else {
                            totalAllocated += installmentValue;
                        }

                        this.previewInstallments.push({
                            installmentNumber: currentNumber++,
                            amount: amount,
                            dueDate: new Date(currentDueDate)
                        });
                    }
                }
            }
        }
    }

    addCustomRow() {
        this.customInstallments.push({ amount: 0, dueDate: new Date() });
    }

    removeCustomRow(index: number) {
        this.customInstallments.splice(index, 1);
    }

    getCustomTotal(): number {
        return this.customInstallments.reduce((sum, item) => sum + (item.amount || 0), 0);
    }

    savePlan() {
        if (!this.selectedEnrollment) return;

        if (this.planMode === 'equal') {
            const dto: CreatePaymentPlanDto = {
                enrollmentId: this.selectedEnrollment.id,
                installmentCount: this.installmentCount,
                planStartDate: this.planStartDate,
                downPaymentAmount: this.downPaymentAmount > 0 ? this.downPaymentAmount : null
            };

            this.planService.addAsync(dto).subscribe({
                next: () => {
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Başarılı',
                        detail: 'Taksit planı oluşturuldu.'
                    });
                    this.showCreatePlanDialog = false;
                    this.getEnrollments();
                },
                error: (err) => {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: err.error || err.message
                    });
                }
            });
        } else {
            // Custom Plan Mode
            const customTotal = this.getCustomTotal();
            const netAmount = this.selectedEnrollment.netAmount || 0;
            
            if (Math.abs(customTotal - netAmount) > 0.05) {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: `Taksit toplamları (${customTotal} TL) sözleşme net tutarı ile (${netAmount} TL) eşleşmelidir.`
                });
                return;
            }

            const dto: CreateCustomPaymentPlanDto = {
                enrollmentId: this.selectedEnrollment.id,
                customInstallments: this.customInstallments
            };

            this.planService.addCustomPlan(dto).subscribe({
                next: () => {
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Başarılı',
                        detail: 'Özel taksit planı oluşturuldu.'
                    });
                    this.showCreatePlanDialog = false;
                    this.getEnrollments();
                },
                error: (err) => {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: err.error || err.message
                    });
                }
            });
        }
    }

    viewPlanDetails(enrollment: EnrollmentDto) {
        this.selectedEnrollment = enrollment;
        this.planService.getPlanByEnrollmentId(enrollment.id).subscribe({
            next: (data) => {
                this.selectedPlan = data;
                this.showPlanDetailsDialog = true;
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Taksit planı detayları yüklenemedi.'
                });
            }
        });
    }

    cancelPlan(planId: any) {
        this.confirmationService.confirm({
            message: 'Bu taksit planını iptal etmek istediğinize emin misiniz? Yapılan ödemeler etkilenebilir.',
            header: 'Planı İptal Et',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.planService.deleteAsync(planId).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Taksit planı iptal edildi.'
                        });
                        this.showPlanDetailsDialog = false;
                        this.getEnrollments();
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Hata',
                            detail: err.message
                        });
                    }
                });
            }
        });
    }

    openRecordPayment(installment: InstallmentDto) {
        if (!this.selectedEnrollment) return;

        this.selectedInstallment = installment;
        this.paymentAmount = installment.amount! - installment.paidAmount!;
        this.paymentMethod = 1;
        this.paymentReference = '';
        
        // Find parents for this student
        const studentId = this.selectedEnrollment.studentId;
        this.studentParents = this.parentList.filter(p => 
            p.children && p.children.some(c => c.studentId === studentId)
        );

        if (this.studentParents.length > 0) {
            // Find financial responsible first, otherwise primary, otherwise first parent
            const financial = this.studentParents.find(p => 
                p.children!.some(c => c.studentId === studentId && c.isFinancialResponsible)
            );
            const primary = this.studentParents.find(p => 
                p.children!.some(c => c.studentId === studentId && c.isPrimaryContact)
            );
            this.selectedParentId = financial ? financial.id : (primary ? primary.id : this.studentParents[0].id);
        } else {
            this.selectedParentId = null;
        }

        this.showRecordPaymentDialog = true;
    }

    recordPayment() {
        if (!this.selectedEnrollment || !this.selectedInstallment) return;

        if (!this.selectedParentId) {
            this.messageService.add({
                severity: 'error',
                summary: 'Hata',
                detail: 'Lütfen ödemeyi yapan veliyi seçin. Öğrenciye bağlı veli yoksa, önce Veli Yönetimi sayfasından atama yapın.'
            });
            return;
        }

        const dto = {
            enrollmentId: this.selectedEnrollment.id,
            installmentId: this.selectedInstallment.id,
            parentId: this.selectedParentId,
            amount: this.paymentAmount,
            paymentMethod: this.paymentMethod,
            transactionReference: this.paymentReference
        };

        this.paymentService.addAsync(dto).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Ödeme başarıyla kaydedildi.'
                });
                this.showRecordPaymentDialog = false;
                // Refresh plan details
                this.viewPlanDetails(this.selectedEnrollment!);
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: err.error || err.message
                });
            }
        });
    }

    getPlanProgress(plan: PaymentPlanDto): number {
        if (!plan || !plan.totalAmount) return 0;
        const paid = plan.installments?.reduce((sum, i) => sum + (i.paidAmount || 0), 0) || 0;
        return Math.min(100, Math.round((paid / plan.totalAmount) * 100));
    }

    getPlanTotalPaid(plan: PaymentPlanDto): number {
        if (!plan) return 0;
        return plan.installments?.reduce((sum, i) => sum + (i.paidAmount || 0), 0) || 0;
    }

    getPlanTotalRemaining(plan: PaymentPlanDto): number {
        if (!plan || !plan.totalAmount) return 0;
        return plan.totalAmount - this.getPlanTotalPaid(plan);
    }

    getStatusStyle(status?: number) {
        const found = this.installmentStatuses.find(s => s.value === status);
        return found ? found.color : '';
    }

    getStatusLabel(status?: number) {
        const found = this.installmentStatuses.find(s => s.value === status);
        return found ? found.label : 'Bilinmeyen';
    }

    printPaymentPlan(enrollment: EnrollmentDto) {
        this.planService.getPlanByEnrollmentId(enrollment.id).subscribe({
            next: (plan) => {
                this.generatePrintOutput(enrollment, plan);
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Taksit planı detayları alınamadı.'
                });
            }
        });
    }

    printPaymentPlanFromDialog() {
        if (this.selectedEnrollment && this.selectedPlan) {
            this.generatePrintOutput(this.selectedEnrollment, this.selectedPlan);
        }
    }

    private generatePrintOutput(enrollment: EnrollmentDto, plan: PaymentPlanDto) {
        const studentId = enrollment.studentId;
        const parents = this.parentList.filter(p => 
            p.children && p.children.some(c => c.studentId === studentId)
        );
        const financialResponsible = parents.find(p => 
            p.children!.some(c => c.studentId === studentId && c.isFinancialResponsible)
        ) || parents.find(p => 
            p.children!.some(c => c.studentId === studentId && c.isPrimaryContact)
        ) || parents[0];

        const formatCurrency = (val?: number) => {
            if (val === undefined || val === null) return '0,00 ₺';
            return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(val);
        };

        const formatDate = (dateStr?: any) => {
            if (!dateStr) return '-';
            const date = new Date(dateStr);
            return new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
        };

        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            this.messageService.add({
                severity: 'error',
                summary: 'Hata',
                detail: 'Yazıcı penceresi açılamadı. Lütfen tarayıcı pop-up engelleyicinizi devre dışı bırakın.'
            });
            return;
        }

        const parentName = financialResponsible?.name || 'Belirtilmedi';
        const parentTc = financialResponsible?.tcKimlikNo || 'Belirtilmedi';
        const parentPhone = financialResponsible?.phone || 'Belirtilmedi';
        const parentEmail = financialResponsible?.email || 'Belirtilmedi';
        const parentAddress = financialResponsible?.address || 'Belirtilmedi';

        const dateOfPrint = formatDate(new Date());

        let installmentRows = '';
        if (plan.installments && plan.installments.length > 0) {
            plan.installments.forEach(inst => {
                const statusLabel = this.getStatusLabel(inst.status);
                const remaining = inst.amount! - inst.paidAmount!;
                installmentRows += `
                    <tr>
                        <td class="text-center font-bold">${inst.installmentNumber}</td>
                        <td>${formatDate(inst.dueDate)}</td>
                        <td class="text-right font-semibold">${formatCurrency(inst.amount)}</td>
                        <td class="text-right text-green-700">${formatCurrency(inst.paidAmount)}</td>
                        <td class="text-right font-bold">${formatCurrency(remaining)}</td>
                        <td class="text-center">${formatDate(inst.paidDate)}</td>
                        <td class="text-center"><span class="badge status-${inst.status}">${statusLabel}</span></td>
                    </tr>
                `;
            });
        } else {
            installmentRows = `<tr><td colspan="7" class="text-center">Taksit kaydı bulunamadı.</td></tr>`;
        }

        const totalPaid = this.getPlanTotalPaid(plan);
        const totalRemaining = this.getPlanTotalRemaining(plan);

        const content = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Ödeme Planı ve Taahhütname - ${enrollment.studentName}</title>
            <meta charset="utf-8">
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    color: #2c3e50;
                    margin: 40px;
                    padding: 0;
                    font-size: 13px;
                    line-height: 1.4;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                }
                .header-table {
                    width: 100%;
                    margin-bottom: 30px;
                    border-collapse: collapse;
                }
                .header-logo {
                    font-size: 26px;
                    font-weight: 800;
                    color: #1a365d;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }
                .header-sublogo {
                    font-size: 11px;
                    font-weight: 500;
                    color: #4a5568;
                    margin-top: 4px;
                }
                .header-title {
                    text-align: right;
                    font-size: 16px;
                    font-weight: 700;
                    color: #2b6cb0;
                    text-transform: uppercase;
                }
                .header-date {
                    text-align: right;
                    font-size: 11px;
                    color: #718096;
                    margin-top: 4px;
                }
                .divider {
                    height: 3px;
                    background: linear-gradient(90deg, #1a365d 0%, #2b6cb0 100%);
                    margin-bottom: 25px;
                }
                .info-grid {
                    display: table;
                    width: 100%;
                    margin-bottom: 25px;
                    table-layout: fixed;
                }
                .info-column {
                    display: table-cell;
                    width: 50%;
                    vertical-align: top;
                }
                .info-column:first-child {
                    padding-right: 15px;
                }
                .info-column:last-child {
                    padding-left: 15px;
                }
                .info-card {
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    background-color: #f8fafc;
                    padding: 15px;
                    height: 100%;
                }
                .info-card h3 {
                    margin: 0 0 12px 0;
                    font-size: 13px;
                    font-weight: 700;
                    color: #1a365d;
                    border-bottom: 1.5px solid #e2e8f0;
                    padding-bottom: 6px;
                    text-transform: uppercase;
                }
                .info-row {
                    margin-bottom: 8px;
                    font-size: 12px;
                }
                .info-row:last-child {
                    margin-bottom: 0;
                }
                .info-label {
                    font-weight: 600;
                    color: #4a5568;
                    display: inline-block;
                    width: 120px;
                }
                .info-value {
                    color: #1a202c;
                }
                .table-title {
                    font-size: 14px;
                    font-weight: 700;
                    color: #1a365d;
                    margin: 25px 0 10px 0;
                    text-transform: uppercase;
                }
                .data-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 25px;
                }
                .data-table th {
                    background-color: #2d3748;
                    color: #ffffff;
                    font-weight: 600;
                    font-size: 11px;
                    text-transform: uppercase;
                    padding: 8px 10px;
                    border: 1px solid #2d3748;
                }
                .data-table td {
                    padding: 8px 10px;
                    border: 1px solid #e2e8f0;
                    font-size: 12px;
                }
                .data-table tr:nth-child(even) {
                    background-color: #f8fafc;
                }
                .text-right {
                    text-align: right;
                }
                .text-center {
                    text-align: center;
                }
                .font-bold {
                    font-weight: bold;
                }
                .badge {
                    display: inline-block;
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-size: 10px;
                    font-weight: 700;
                    text-transform: uppercase;
                }
                .status-1 { background-color: #edf2f7; color: #4a5568; border: 1px solid #cbd5e0; } /* Bekliyor */
                .status-2 { background-color: #c6f6d5; color: #22543d; border: 1px solid #9ae6b4; } /* Ödendi */
                .status-3 { background-color: #feebc8; color: #744210; border: 1px solid #fbd38d; } /* Kısmi Ödendi */
                .status-4 { background-color: #fed7d7; color: #742a2a; border: 1px solid #feb2b2; } /* Gecikmede */
                
                .summary-table-container {
                    width: 100%;
                    margin-bottom: 30px;
                }
                .summary-table {
                    width: 300px;
                    margin-left: auto;
                    border-collapse: collapse;
                }
                .summary-table td {
                    padding: 6px 10px;
                    border: 1px solid #e2e8f0;
                    font-size: 12px;
                }
                .summary-table tr.total-row td {
                    background-color: #edf2f7;
                    font-weight: 700;
                    color: #1a365d;
                    border: 1.5px solid #cbd5e0;
                    font-size: 13px;
                }
                .terms-card {
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    padding: 15px;
                    background-color: #fff;
                    margin-bottom: 40px;
                    font-size: 11px;
                    color: #4a5568;
                }
                .terms-card h4 {
                    margin: 0 0 8px 0;
                    font-size: 12px;
                    font-weight: 700;
                    color: #1a365d;
                    text-transform: uppercase;
                }
                .terms-card ol {
                    margin: 0;
                    padding-left: 20px;
                }
                .terms-card li {
                    margin-bottom: 4px;
                }
                .signature-container {
                    display: table;
                    width: 100%;
                    margin-top: 50px;
                }
                .signature-box {
                    display: table-cell;
                    width: 50%;
                    text-align: center;
                }
                .signature-line {
                    margin: 50px auto 10px auto;
                    width: 180px;
                    border-top: 1px solid #4a5568;
                }
                .signature-title {
                    font-weight: 700;
                    font-size: 12px;
                    color: #1a365d;
                }
                .signature-subtitle {
                    font-size: 10px;
                    color: #718096;
                    margin-top: 2px;
                }
                .no-print-btn {
                    background-color: #2b6cb0;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    font-size: 14px;
                    font-weight: 600;
                    border-radius: 6px;
                    cursor: pointer;
                    margin-bottom: 20px;
                    box-shadow: 0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08);
                }
                .no-print-btn:hover {
                    background-color: #2c5282;
                }
                @media print {
                    .no-print {
                        display: none;
                    }
                    body {
                        margin: 20px;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="no-print" style="text-align: right;">
                    <button class="no-print-btn" onclick="window.print()">Yazdır / PDF Kaydet</button>
                </div>
                
                <table class="header-table">
                    <tr>
                        <td>
                            <div class="header-logo font-bold">İNGİLİZ KÜLTÜR</div>
                            <div class="header-sublogo">YABANCI DİL KURSLARI</div>
                        </td>
                        <td>
                            <div class="header-title">ÖĞRENCİ ÖDEME PLANI</div>
                            <div class="header-date">Düzenleme Tarihi: ${dateOfPrint}</div>
                        </td>
                    </tr>
                </table>
                
                <div class="divider"></div>
                
                <div class="info-grid">
                    <div class="info-column">
                        <div class="info-card">
                            <h3>Öğrenci Bilgileri</h3>
                            <div class="info-row">
                                <span class="info-label">Öğrenci Adı:</span>
                                <span class="info-value font-bold">${enrollment.studentName || '-'}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Sözleşme No:</span>
                                <span class="info-value">${enrollment.contractNumber || '-'}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Kayıtlı Kurs/Ders:</span>
                                <span class="info-value">${enrollment.lessonName || '-'}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Akademik Dönem:</span>
                                <span class="info-value">${enrollment.academicPeriodName || '-'}</span>
                            </div>
                        </div>
                    </div>
                    <div class="info-column">
                        <div class="info-card">
                            <h3>Veli / Ödeme Sorumlusu</h3>
                            <div class="info-row">
                                <span class="info-label">Veli Adı Soyadı:</span>
                                <span class="info-value font-bold">${parentName}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">T.C. Kimlik No:</span>
                                <span class="info-value">${parentTc}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Telefon:</span>
                                <span class="info-value">${parentPhone}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">E-Posta:</span>
                                <span class="info-value">${parentEmail}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Adres:</span>
                                <span class="info-value">${parentAddress}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="table-title">Taksit Planı ve Tahsilat Detayları</div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 8%">No</th>
                            <th style="width: 18%">Vade Tarihi</th>
                            <th class="text-right" style="width: 18%">Taksit Tutarı</th>
                            <th class="text-right" style="width: 18%">Ödenen Tutar</th>
                            <th class="text-right" style="width: 18%">Kalan Tutar</th>
                            <th class="text-center" style="width: 18%">Ödeme Tarihi</th>
                            <th class="text-center" style="width: 12%">Durum</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${installmentRows}
                    </tbody>
                </table>
                
                <div class="summary-table-container">
                    <table class="summary-table">
                        <tr>
                            <td>Toplam Sözleşme Tutarı</td>
                            <td class="text-right font-bold">${formatCurrency(plan.totalAmount)}</td>
                        </tr>
                        <tr>
                            <td style="color: #22543d;">Toplam Tahsil Edilen</td>
                            <td class="text-right font-bold" style="color: #22543d;">${formatCurrency(totalPaid)}</td>
                        </tr>
                        <tr class="total-row">
                            <td>Toplam Kalan Borç</td>
                            <td class="text-right">${formatCurrency(totalRemaining)}</td>
                        </tr>
                    </table>
                </div>
                
                <div class="terms-card">
                    <h4>ÖDEME TAAHHÜTNAMESİ VE GENEL ŞARTLAR</h4>
                    <ol>
                        <li>İşbu ödeme planı ve taahhütname, yukarıda bilgileri belirtilen kursiyerin eğitim hizmet bedelinin ödenmesine dair tanzim edilmiştir.</li>
                        <li>Ödemeler, tabloda gösterilen vade tarihlerinde herhangi bir ihbar veya ihtara gerek kalmaksızın kurum veznesine veya kurumun ilan ettiği banka hesabına yapılacaktır.</li>
                        <li>Geciken ödemelere yasal gecikme faizi uygulanabilir.</li>
                        <li>Mücbir sebepler dışında kayıt iptali durumunda, kurumun kayıt ve iptal şartnamelerindeki ilgili maddeler geçerlidir.</li>
                        <li>İşbu taahhütname 2 (iki) nüsha olarak düzenlenmiş olup taraflarca okunarak imzalanmıştır.</li>
                    </ol>
                </div>
                
                <div class="signature-container">
                    <div class="signature-box">
                        <div class="signature-title">TAAHHÜT EDEN (VELİ)</div>
                        <div class="signature-subtitle">Adı Soyadı / İmza</div>
                        <div class="signature-line"></div>
                    </div>
                    <div class="signature-box">
                        <div class="signature-title">KURUM YETKİLİSİ</div>
                        <div class="signature-subtitle">Kaşe / İmza</div>
                        <div class="signature-line"></div>
                    </div>
                </div>
            </div>
        </body>
        </html>
        `;

        printWindow.document.write(content);
        printWindow.document.close();
    }
}
