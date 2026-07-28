export * from './account.service';
import { AccountService } from './account.service';
export * from './family.service';
import { FamilyService } from './family.service';
export * from './lesson.service';
import { LessonService } from './lesson.service';
export * from './session.service';
import { SessionService } from './session.service';
export * from './student.service';
import { StudentService } from './student.service';
export * from './teacher.service';
import { TeacherService } from './teacher.service';

// CRM Services
export * from './branch.service';
import { BranchService } from './branch.service';
export * from './academic-period.service';
import { AcademicPeriodService } from './academic-period.service';
export * from './parent.service';
import { ParentService } from './parent.service';
export * from './enrollment.service';
import { EnrollmentService } from './enrollment.service';
export * from './payment-plan.service';
import { PaymentPlanService } from './payment-plan.service';
export * from './installment.service';
import { InstallmentService } from './installment.service';
export * from './payment.service';
import { PaymentService } from './payment.service';
export * from './crm-dashboard.service';
import { CrmDashboardService } from './crm-dashboard.service';
export * from './parent-portal.service';
import { ParentPortalService } from './parent-portal.service';
export * from './reminder.service';
import { ReminderService } from './reminder.service';
export * from './aging-report.service';
import { AgingReportService } from './aging-report.service';

export const APIS = [
    AccountService, 
    FamilyService, 
    LessonService, 
    SessionService, 
    StudentService, 
    TeacherService,
    BranchService,
    AcademicPeriodService,
    ParentService,
    EnrollmentService,
    PaymentPlanService,
    InstallmentService,
    PaymentService,
    CrmDashboardService,
    ParentPortalService,
    ReminderService,
    AgingReportService
];
