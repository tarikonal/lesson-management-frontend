export class InstallmentDto {
    id?: any;
    paymentPlanId?: any;
    installmentNumber?: number;
    amount?: number;
    dueDate?: any;
    paidAmount?: number;
    paidDate?: any | null;
    status?: number; // InstallmentStatus enum index
    daysOverdue?: number;
    studentName?: string;
    lessonName?: string;
    eklemeTarihi?: any;
}

export class UpdateInstallmentDto {
    id?: any;
    amount?: number;
    dueDate?: any;
    guncelleyenKullaniciId?: any | null;
}
