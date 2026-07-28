export class PaymentDto {
    id?: any;
    enrollmentId?: any;
    studentName?: string;
    lessonName?: string;
    installmentId?: any | null;
    installmentNumber?: number | null;
    parentId?: any;
    parentName?: string;
    amount?: number;
    paymentDate?: any;
    paymentMethod?: number; // PaymentMethod enum index
    transactionReference?: string | null;
    posTransactionId?: string | null;
    status?: number; // PaymentStatus enum index
    notes?: string | null;
    eklemeTarihi?: any;
}

export class CreatePaymentDto {
    enrollmentId?: any;
    installmentId?: any | null;
    parentId?: any;
    amount?: number;
    paymentMethod?: number;
    transactionReference?: string | null;
    notes?: string | null;
    ekleyenKullaniciId?: any | null;
}

export class ProcessOnlinePaymentDto {
    installmentIds?: any[];
    parentId?: any;
    cardHolderName?: string;
    cardNumber?: string;
    expMonth?: string;
    expYear?: string;
    cvv?: string;
    amount?: number;
}

export class OnlinePaymentResultDto {
    success?: boolean;
    message?: string;
    transactionId?: string | null;
    redirectUrl?: string | null;
}
