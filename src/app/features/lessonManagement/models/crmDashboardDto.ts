export class CrmDashboardDto {
    totalStudents?: number;
    activeEnrollments?: number;
    monthlyRevenue?: number;
    totalOutstanding?: number;
    overdueAmount?: number;
    overdueInstallmentCount?: number;
    collectionRate?: number;
    upcomingInstallments?: UpcomingInstallmentDto[];
    agingSummary?: AgingBucketDto[];
    monthlyRevenueChart?: MonthlyRevenueItemDto[];
}

export class UpcomingInstallmentDto {
    installmentId?: any;
    installmentNumber?: number;
    studentName?: string;
    lessonName?: string;
    parentName?: string;
    parentPhone?: string;
    amount?: number;
    dueDate?: any;
}

export class AgingBucketDto {
    bucketName?: string;
    amount?: number;
    count?: number;
}

export class MonthlyRevenueItemDto {
    monthName?: string;
    amount?: number;
}

export class AgingReportDto {
    parentId?: any;
    parentName?: string;
    current?: number;
    days1_30?: number;
    days31_60?: number;
    days61_90?: number;
    days90Plus?: number;
    totalOverdue?: number;
    totalOutstanding?: number;
}
