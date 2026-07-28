import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AcademicPeriodService } from '../../services/academic-period.service';
import { AcademicPeriodDto, CreateAcademicPeriodDto, UpdateAcademicPeriodDto } from '../../models/academicPeriodDto';

@Component({
    selector: 'app-academic-period',
    templateUrl: './academic-period.component.html',
})
export class AcademicPeriodComponent implements OnInit {
    periodList: AcademicPeriodDto[] = [];
    periodSaveModel = new CreateAcademicPeriodDto();
    periodUpdateModel = new UpdateAcademicPeriodDto();
    showGuncelleDialog: boolean = false;

    constructor(
        private periodService: AcademicPeriodService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getPeriods();
    }

    getPeriods() {
        this.periodService.getAllAsync().subscribe({
            next: (data) => {
                // Ensure dates are parsed correctly
                this.periodList = data.map((item: any) => {
                    return {
                        ...item,
                        startDate: item.startDate ? new Date(item.startDate) : null,
                        endDate: item.endDate ? new Date(item.endDate) : null
                    };
                });
            },
            error: (err) => {
                console.error(err);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Dönemler yüklenirken bir hata oluştu.'
                });
            }
        });
    }

    ekle() {
        this.periodService.addAsync(this.periodSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Dönem başarıyla eklendi.'
                });
                this.periodSaveModel = new CreateAcademicPeriodDto();
                this.getPeriods();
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

    guncelleDialog(period: AcademicPeriodDto) {
        this.periodUpdateModel = {
            id: period.id,
            name: period.name,
            startDate: period.startDate ? new Date(period.startDate) : null,
            endDate: period.endDate ? new Date(period.endDate) : null
        } as UpdateAcademicPeriodDto;
        this.showGuncelleDialog = true;
    }

    guncelle() {
        this.periodService.updateAsync(this.periodUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Dönem güncellendi.'
                });
                this.showGuncelleDialog = false;
                this.getPeriods();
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
            message: 'Bu akademik dönemi silmek istediğinize emin misiniz? Bu döneme bağlı tüm öğrenci kayıtları etkilenecektir.',
            header: 'Dönem Sil',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.periodService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Dönem silindi.'
                        });
                        this.getPeriods();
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
