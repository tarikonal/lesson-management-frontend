import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ParentService } from '../../services/parent.service';
import { StudentService } from '../../services/student.service';
import { ParentDto, CreateParentDto, UpdateParentDto, AssignStudentDto } from '../../models/parentDto';
import { StudentDto } from '../../models/studentDto';

@Component({
    selector: 'app-parent',
    templateUrl: './parent.component.html',
})
export class ParentComponent implements OnInit {
    parentList: ParentDto[] = [];
    studentList: StudentDto[] = [];
    
    parentSaveModel = new CreateParentDto();
    parentUpdateModel = new UpdateParentDto();
    
    assignModel = new AssignStudentDto();
    selectedParentForAssign?: ParentDto;
    
    showGuncelleDialog: boolean = false;
    showAssignDialog: boolean = false;
    
    relationshipTypes = [
        { label: 'Anne', value: 1 },
        { label: 'Baba', value: 2 },
        { label: 'Veli / Vasi', value: 3 },
        { label: 'Diğer', value: 4 }
    ];

    constructor(
        private parentService: ParentService,
        private studentService: StudentService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getParents();
        this.getStudents();
    }

    getParents() {
        this.parentService.getAllAsync().subscribe({
            next: (data) => {
                this.parentList = data;
            },
            error: (err) => {
                console.error(err);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Veliler yüklenirken bir hata oluştu.'
                });
            }
        });
    }

    getStudents() {
        this.studentService.getAllAsync().subscribe({
            next: (data) => {
                this.studentList = data;
            },
            error: (err) => {
                console.error(err);
            }
        });
    }

    ekle() {
        this.parentService.addAsync(this.parentSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Veli başarıyla eklendi.'
                });
                this.parentSaveModel = new CreateParentDto();
                this.getParents();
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

    guncelleDialog(parent: ParentDto) {
        this.parentUpdateModel = {
            id: parent.id,
            name: parent.name,
            tcKimlikNo: parent.tcKimlikNo,
            phone: parent.phone,
            email: parent.email,
            address: parent.address,
            occupation: parent.occupation,
            createPortalAccount: false,
            portalUsername: '',
            portalPassword: '',
            deletePortalAccount: false
        } as UpdateParentDto;
        this.showGuncelleDialog = true;
    }

    guncelle() {
        this.parentService.updateAsync(this.parentUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Veli güncellendi.'
                });
                this.showGuncelleDialog = false;
                this.getParents();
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
            message: 'Bu veliyi silmek istediğinize emin misiniz? Veliye bağlı çocuk ilişkileri ve ödemeler etkilenebilir.',
            header: 'Veli Sil',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.parentService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Veli silindi.'
                        });
                        this.getParents();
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

    openAssignDialog(parent: ParentDto) {
        this.selectedParentForAssign = parent;
        this.assignModel = {
            studentId: null,
            relationshipType: 1,
            isPrimaryContact: true,
            isFinancialResponsible: true
        };
        this.showAssignDialog = true;
    }

    getRelationshipTypeLabel(val?: number): string {
        const found = this.relationshipTypes.find(r => r.value === val);
        return found ? found.label : 'Bilinmeyen';
    }

    assignStudent() {
        if (!this.selectedParentForAssign || !this.assignModel.studentId) return;

        this.parentService.assignStudent(this.selectedParentForAssign.id, this.assignModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Öğrenci veliye başarıyla atandı.'
                });
                this.showAssignDialog = false;
                this.getParents();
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

    removeStudent(parentId: any, studentId: any) {
        this.parentService.removeStudent(parentId, studentId).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Öğrenci ilişkisi kaldırıldı.'
                });
                this.getParents();
                // dialog'taki veliyi güncelle
                const updated = this.parentList.find(p => p.id === parentId);
                if (updated) {
                    this.selectedParentForAssign = updated;
                }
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

    hasPortalAccess(parentId: any): boolean {
        const found = this.parentList.find(p => p.id === parentId);
        return found ? !!found.portalUserId : false;
    }
}
