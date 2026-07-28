import { Component, OnInit } from '@angular/core';
// Theme
import {
    ConfirmationService,
    ConfirmEventType,
    MessageService,
} from 'primeng/api';

import { LessonService } from '../../services/lesson.service';

import { LessonDto } from '../../models/lessonDto';
import { UpdateLessonDto } from '../../models/updateLessonDto';
import { CreateLessonDto } from '../../models/createLessonDto';
import { BranchService } from '../../services/branch.service';
import { BranchDto } from '../../models/branchDto';

@Component({
    selector: 'app-lesson',
    templateUrl: './lesson.component.html',
})
export class LessonComponent implements OnInit {
    lessonList!: LessonDto[];
    branchList: BranchDto[] = [];
    lessonUpdateModel = new UpdateLessonDto();
    lessonSaveModel = new CreateLessonDto();
    showGuncelleDialog: boolean = false;

    levelList = [
        { label: 'Starter', value: 0 },
        { label: 'A1', value: 1 },
        { label: 'A2', value: 2 },
        { label: 'B1', value: 3 },
        { label: 'B2', value: 4 },
        { label: 'C1', value: 5 },
        { label: 'C2', value: 6 },
        { label: 'ExamPrep', value: 7 },
        { label: 'Kids', value: 8 }
    ];

    constructor(
        private lessonService: LessonService,
        private branchService: BranchService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}
    ngOnInit(): void {
        // this.amacList =
        //     [
        //         {
        //             id: 'any',
        //             aciklama: 'stringstringstringstringstringstringstringstringstringstring',
        //             aktifMi: 'string'
        //         },
        //         {
        //             id: 'any',
        //             aciklama: 'stringstringstringstringstringstringstringstringstringstring',
        //             aktifMi: 'string'
        //         },
        //
        //     ]

        this.getLessons();
        this.getBranches();
    }

    getBranches() {
        this.branchService.getAllAsync().subscribe({
            next: (data) => {
                this.branchList = data;
            },
            error: (err) => {
                console.error('Şubeler yüklenemedi:', err);
            }
        });
    }

    getLessons() {
        console.log('getLessons çalıştı');
        this.lessonService.getAllAsync().subscribe(
            (data) => {
                this.lessonList = data; //.body
            },

            (error) => {
                if (error.status === 401) {
                    // Display error message for 401 status code
                    console.log(
                        'Unauthorized: Please provide valid credentials.'
                    );
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: 'Giriş Sayfasına Yönlendiriliyorsunuz',
                    });
                   // sessionStorage.clear();
                    // window.location.href =
                    // 'https://lessonManagement.tarikonal.com.tr';
                } else {
                    // Handle other error cases
                    console.error('An error occurred:', error);
                }
            }
        );
    }

    ekle() {
        this.lessonService.addAsync(this.lessonSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: ' Eklendi.',
                });

                this.getLessons();
            },
            error: (err) => {
                //console.log(err);
                if (err.error.status === 400) {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: 'Eksik giriş yaptınız.',
                    });
                } else {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: err.message,
                    });
                } //else
            },
        });
    }

    guncelle() {
        this.lessonService.updateAsync(this.lessonUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: ' Güncellendi',
                });
                this.showGuncelleDialog = false;
                this.getLessons();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: err.message,
                });
                console.error('An error occurred:', err);
            },
        });
    }

    guncelleDialog(value: any) {
        console.log(value);
        this.lessonUpdateModel = { ...value };
        this.showGuncelleDialog = true;
    }

    sil(id: any) {
        this.confirmationService.confirm({
            message: 'Bu kaydı silmek istediğinize emin misiniz?',
            header: 'Silme İşlemi',
            icon: 'pi pi-info-circle',
            accept: () => {
                this.lessonService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: ' silme işlemi başarılı',
                        });
                        this.getLessons();
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Hata',
                            detail: err.message,
                        });
                    },
                });
            },
            reject: (type: any) => {
                switch (type) {
                    case ConfirmEventType.REJECT:
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Reddedildi',
                            detail: ' silme işlemini iptal ettiniz',
                        });
                        break;
                    case ConfirmEventType.CANCEL:
                        this.messageService.add({
                            severity: 'warn',
                            summary: 'İptal Edildi',
                            detail: ' silme işleminden çıktınız.',
                        });
                        break;
                }
            },
        });
    }
}
