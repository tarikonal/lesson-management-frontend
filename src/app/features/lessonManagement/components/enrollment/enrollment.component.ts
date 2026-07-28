import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { EnrollmentService } from '../../services/enrollment.service';
import { StudentService } from '../../services/student.service';
import { LessonService } from '../../services/lesson.service';
import { AcademicPeriodService } from '../../services/academic-period.service';
import { LevelPriceService } from '../../services/level-price.service';
import { EnrollmentDto, CreateEnrollmentDto, UpdateEnrollmentDto } from '../../models/enrollmentDto';
import { StudentDto } from '../../models/studentDto';
import { LessonDto } from '../../models/lessonDto';
import { AcademicPeriodDto } from '../../models/academicPeriodDto';
import { LevelPriceDto } from '../../models/levelPriceDto';

@Component({
    selector: 'app-enrollment',
    templateUrl: './enrollment.component.html',
})
export class EnrollmentComponent implements OnInit {
    enrollmentList: EnrollmentDto[] = [];
    studentList: StudentDto[] = [];
    lessonList: LessonDto[] = [];
    periodList: AcademicPeriodDto[] = [];
    levelPrices: LevelPriceDto[] = [];

    enrollmentSaveModel = new CreateEnrollmentDto();
    enrollmentUpdateModel = new UpdateEnrollmentDto();
    showGuncelleDialog: boolean = false;

    constructor(
        private enrollmentService: EnrollmentService,
        private studentService: StudentService,
        private lessonService: LessonService,
        private periodService: AcademicPeriodService,
        private levelPriceService: LevelPriceService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getEnrollments();
        this.getStudents();
        this.getLessons();
        this.getPeriods();
        this.getLevelPrices();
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

    getStudents() {
        this.studentService.getAllAsync().subscribe({
            next: (data) => {
                this.studentList = data;
            }
        });
    }

    getLessons() {
        this.lessonService.getAllAsync().subscribe({
            next: (data) => {
                this.lessonList = data;
            }
        });
    }

    getPeriods() {
        this.periodService.getAllAsync().subscribe({
            next: (data) => {
                this.periodList = data;
            }
        });
    }

    getLevelPrices() {
        this.levelPriceService.getAllAsync().subscribe({
            next: (data) => {
                this.levelPrices = data;
            }
        });
    }

    onLessonSelect() {
        if (this.enrollmentSaveModel.lessonId) {
            const selected = this.lessonList.find(l => l.id === this.enrollmentSaveModel.lessonId);
            if (selected) {
                // Find matching LevelPrice record
                const levelPrice = this.levelPrices.find(lp => lp.level === selected.level);
                if (levelPrice) {
                    this.enrollmentSaveModel.totalAmount = levelPrice.price;
                } else {
                    this.enrollmentSaveModel.totalAmount = selected.price;
                }
                this.enrollmentSaveModel.discountAmount = 0;
            }
        }
    }

    ekle() {
        this.enrollmentService.addAsync(this.enrollmentSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Kayıt başarıyla oluşturuldu.'
                });
                this.enrollmentSaveModel = new CreateEnrollmentDto();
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

    guncelleDialog(enrollment: EnrollmentDto) {
        this.enrollmentUpdateModel = {
            id: enrollment.id,
            totalAmount: enrollment.totalAmount,
            discountAmount: enrollment.discountAmount,
            academicPeriodId: enrollment.academicPeriodId
        } as UpdateEnrollmentDto;
        this.showGuncelleDialog = true;
    }

    guncelle() {
        this.enrollmentService.updateAsync(this.enrollmentUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Kayıt güncellendi.'
                });
                this.showGuncelleDialog = false;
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

    sil(id: any) {
        this.confirmationService.confirm({
            message: 'Bu öğrenci kaydını silmek istediğinize emin misiniz? Kayda ait ödeme planları ve tüm ödemeler kalıcı olarak silinecektir!',
            header: 'Kayıt Sil',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.enrollmentService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Kayıt silindi.'
                        });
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
}
