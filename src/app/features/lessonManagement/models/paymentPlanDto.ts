import { InstallmentDto } from './installmentDto';

export class PaymentPlanDto {
    id?: any;
    enrollmentId?: any;
    studentName?: string;
    lessonName?: string;
    totalAmount?: number;
    installmentCount?: number;
    planStartDate?: any;
    status?: number; // PlanStatus enum index
    installments?: InstallmentDto[];
    eklemeTarihi?: any;
}

export class CreatePaymentPlanDto {
    enrollmentId?: any;
    installmentCount?: number;
    planStartDate?: any;
    downPaymentAmount?: number | null;
    ekleyenKullaniciId?: any | null;
}

export class CreateCustomPaymentPlanDto {
    enrollmentId?: any;
    customInstallments?: CustomInstallmentRequestDto[];
    ekleyenKullaniciId?: any | null;
}

export class CustomInstallmentRequestDto {
    amount?: number;
    dueDate?: any;
}
