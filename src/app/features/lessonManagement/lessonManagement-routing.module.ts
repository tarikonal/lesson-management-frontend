import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from '../dashboard/components/dashboard/dashboard.component';

import { AccountComponent } from './components/account/account.component';
import { LessonComponent } from './components/lesson/lesson.component';

import { StudentComponent } from './components/student/student.component';

// CRM Components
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

import { authGuard } from '../../core/services/auth.guard';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', data: { breadcrumb: 'İstatistikler' }, component: DashboardComponent },
    { path: 'account', data: { breadcrumb: 'Hesaplar', roles: ['Admin'] }, component: AccountComponent, canActivate: [authGuard] },
    { path: 'lesson', data: { breadcrumb: 'Dersler', roles: ['Admin'] }, component: LessonComponent, canActivate: [authGuard] },
    { path: 'student', data: { breadcrumb: 'Öğrenci' }, component: StudentComponent },
    
    // CRM Routes
    { path: 'branch', data: { breadcrumb: 'Şube Tanımları', roles: ['Admin'] }, component: BranchComponent, canActivate: [authGuard] },
    { path: 'classroom', data: { breadcrumb: 'Sınıf Tanımları', roles: ['Admin'] }, component: ClassroomComponent, canActivate: [authGuard] },
    { path: 'level-price', data: { breadcrumb: 'Kur Ücret Tanımları', roles: ['Admin'] }, component: LevelPriceComponent, canActivate: [authGuard] },
    { path: 'academic-period', data: { breadcrumb: 'Dönem Tanımları', roles: ['Admin'] }, component: AcademicPeriodComponent, canActivate: [authGuard] },
    { path: 'parent', data: { breadcrumb: 'Veliler' }, component: ParentComponent },
    { path: 'enrollment', data: { breadcrumb: 'Kayıt İşlemleri' }, component: EnrollmentComponent },
    { path: 'payment-plan', data: { breadcrumb: 'Taksit Planları' }, component: PaymentPlanComponent },
    { path: 'installments', data: { breadcrumb: 'Taksit Takibi' }, component: InstallmentsComponent },
    { path: 'aging-report', data: { breadcrumb: 'Ödeme Gecikme Raporu' }, component: AgingReportComponent },
    { path: 'parent-portal/dashboard', data: { breadcrumb: 'Veli Paneli' }, component: ParentPortalDashboardComponent },
    { path: 'parent-portal/pay', data: { breadcrumb: 'Online Ödeme' }, component: ParentPortalPayComponent }
  ])],
  exports: [RouterModule]
})
export class LessonManagementRoutingModule { }

