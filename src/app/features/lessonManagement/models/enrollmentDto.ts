export class EnrollmentDto {
    id?: any;
    studentId?: any;
    studentName?: string;
    lessonId?: any;
    lessonName?: string;
    contractNumber?: string;
    enrollmentDate?: any;
    totalAmount?: number;
    discountAmount?: number;
    netAmount?: number;
    academicPeriodId?: any | null;
    academicPeriodName?: string | null;
    hasPaymentPlan?: boolean;
    totalPaid?: number;
    totalRemaining?: number;
    eklemeTarihi?: any;
}

export class CreateEnrollmentDto {
    studentId?: any;
    lessonId?: any;
    totalAmount?: number;
    discountAmount?: number;
    academicPeriodId?: any | null;
    ekleyenKullaniciId?: any | null;
}

export class UpdateEnrollmentDto {
    id?: any;
    totalAmount?: number;
    discountAmount?: number;
    academicPeriodId?: any | null;
    guncelleyenKullaniciId?: any | null;
}
