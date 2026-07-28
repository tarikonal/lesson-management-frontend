import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ClassroomService } from '../../services/classroom.service';
import { BranchService } from '../../services/branch.service';
import { ClassroomDto, CreateClassroomDto, UpdateClassroomDto } from '../../models/classroomDto';
import { BranchDto } from '../../models/branchDto';

@Component({
    selector: 'app-classroom',
    templateUrl: './classroom.component.html',
})
export class ClassroomComponent implements OnInit {
    classroomList: ClassroomDto[] = [];
    branchList: BranchDto[] = [];
    classroomSaveModel = new CreateClassroomDto();
    classroomUpdateModel = new UpdateClassroomDto();
    showGuncelleDialog: boolean = false;

    constructor(
        private classroomService: ClassroomService,
        private branchService: BranchService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getClassrooms();
        this.getBranches();
    }

    getClassrooms() {
        this.classroomService.getAllAsync().subscribe({
            next: (data) => {
                this.classroomList = data;
            },
            error: (err) => {
                console.error(err);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Sınıflar yüklenirken bir hata oluştu.'
                });
            }
        });
    }

    getBranches() {
        this.branchService.getAllAsync().subscribe({
            next: (data) => {
                this.branchList = data;
            },
            error: (err) => {
                console.error(err);
            }
        });
    }

    ekle() {
        this.classroomService.addAsync(this.classroomSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Sınıf başarıyla eklendi.'
                });
                this.classroomSaveModel = new CreateClassroomDto();
                this.getClassrooms();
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

    guncelleDialog(classroom: ClassroomDto) {
        this.classroomUpdateModel = { ...classroom } as UpdateClassroomDto;
        this.showGuncelleDialog = true;
    }

    guncelle() {
        this.classroomService.updateAsync(this.classroomUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Sınıf güncellendi.'
                });
                this.showGuncelleDialog = false;
                this.getClassrooms();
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
            message: 'Bu sınıfı silmek istediğinize emin misiniz? Sınıfa bağlı öğrenciler etkilenebilir.',
            header: 'Sınıf Sil',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.classroomService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Sınıf silindi.'
                        });
                        this.getClassrooms();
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
