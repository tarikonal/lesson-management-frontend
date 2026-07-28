import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { BranchService } from '../../services/branch.service';
import { BranchDto, CreateBranchDto, UpdateBranchDto } from '../../models/branchDto';

@Component({
    selector: 'app-branch',
    templateUrl: './branch.component.html',
})
export class BranchComponent implements OnInit {
    branchList: BranchDto[] = [];
    branchSaveModel = new CreateBranchDto();
    branchUpdateModel = new UpdateBranchDto();
    showGuncelleDialog: boolean = false;

    constructor(
        private branchService: BranchService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getBranches();
    }

    getBranches() {
        this.branchService.getAllAsync().subscribe({
            next: (data) => {
                this.branchList = data;
            },
            error: (err) => {
                console.error(err);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Şubeler yüklenirken bir hata oluştu.'
                });
            }
        });
    }

    ekle() {
        this.branchService.addAsync(this.branchSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Şube başarıyla eklendi.'
                });
                this.branchSaveModel = new CreateBranchDto();
                this.getBranches();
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

    guncelleDialog(branch: BranchDto) {
        this.branchUpdateModel = { ...branch } as UpdateBranchDto;
        this.showGuncelleDialog = true;
    }

    guncelle() {
        this.branchService.updateAsync(this.branchUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Şube güncellendi.'
                });
                this.showGuncelleDialog = false;
                this.getBranches();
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
            message: 'Bu şubeyi silmek istediğinize emin misiniz? Şubeye bağlı veriler etkilenebilir.',
            header: 'Şube Sil',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.branchService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Şube silindi.'
                        });
                        this.getBranches();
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
