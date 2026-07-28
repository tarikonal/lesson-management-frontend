// Core
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// Theme
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CalendarModule } from 'primeng/calendar';
import { FileUploadModule } from 'primeng/fileupload';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { ChartModule } from 'primeng/chart';
import { DropdownModule } from 'primeng/dropdown';
import { DataViewModule } from 'primeng/dataview';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { RippleModule } from 'primeng/ripple';
import { InputSwitchModule } from 'primeng/inputswitch';
import { MessageService } from 'primeng/api';
// My Modules
import { LessonManagementRoutingModule } from './lessonManagement-routing.module';
// My Services
import { StudentService } from './services/student.service';
import { LessonService } from './services/lesson.service';
import { AccountService } from './services/account.service';
import { BranchService } from './services/branch.service';
import { AcademicPeriodService } from './services/academic-period.service';
import { ParentService } from './services/parent.service';
import { EnrollmentService } from './services/enrollment.service';
import { PaymentPlanService } from './services/payment-plan.service';
import { InstallmentService } from './services/installment.service';
import { PaymentService } from './services/payment.service';
import { CrmDashboardService } from './services/crm-dashboard.service';
import { ParentPortalService } from './services/parent-portal.service';
import { ReminderService } from './services/reminder.service';
import { AgingReportService } from './services/aging-report.service';
import { LevelPriceService } from './services/level-price.service';
import { ClassroomService } from './services/classroom.service';
// My Components
import { AccountComponent } from './components/account/account.component';
import { StudentComponent } from './components/student/student.component';
import { LessonComponent } from './components/lesson/lesson.component';
import { BranchComponent } from './components/branch/branch.component';
import { AcademicPeriodComponent } from './components/academic-period/academic-period.component';
import { ParentComponent } from './components/parent/parent.component';
import { EnrollmentComponent } from './components/enrollment/enrollment.component';
import { PaymentPlanComponent } from './components/payment-plan/payment-plan.component';
import { InstallmentsComponent } from './components/installments/installments.component';
import { AgingReportComponent } from './components/aging-report/aging-report.component';
import { ParentPortalDashboardComponent } from './components/parent-portal/parent-portal-dashboard.component';
import { ParentPortalPayComponent } from './components/parent-portal/parent-portal-pay.component';
import { LevelPriceComponent } from './components/level-price/level-price.component';
import { ClassroomComponent } from './components/classroom/classroom.component';


@NgModule({
    declarations: [
        StudentComponent,
        LessonComponent,
        AccountComponent,
        BranchComponent,
        AcademicPeriodComponent,
        ParentComponent,
        EnrollmentComponent,
        PaymentPlanComponent,
        InstallmentsComponent,
        AgingReportComponent,
        ParentPortalDashboardComponent,
        ParentPortalPayComponent,
        LevelPriceComponent,
        ClassroomComponent
    ],
    imports: [
        CommonModule,
        LessonManagementRoutingModule,
        ButtonModule,
        DialogModule,
        FileUploadModule,
        FormsModule,
        InputMaskModule,
        InputTextModule,        
        MenuModule,
        ReactiveFormsModule,
        SharedModule,
        TableModule,
        TooltipModule,
        ChartModule,
        DropdownModule,
        InputSwitchModule,
        DataViewModule,
        InputTextareaModule,
        RippleModule,
        CalendarModule
    ],
    providers: [ // Servisleri ekleyin.
        StudentService,
        LessonService,
        AccountService,
        MessageService,
        // CRM Services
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
        AgingReportService,
        LevelPriceService,
        ClassroomService
    ], 
})
export class LessonManagementModule {}
