import { Component, OnInit } from '@angular/core';
import { ConfirmationService, ConfirmEventType, MessageService } from 'primeng/api';
import { AccountService } from '../../services/account.service';

@Component({
    selector: 'app-account',
    templateUrl: './account.component.html',
})
export class AccountComponent implements OnInit {
    accountList: any[] = [];
    accountUpdateModel: any = { id: '', username: '', email: '', roleName: 'User' };
    accountSaveModel: any = { username: '', email: '', password: '', roleName: 'User' };
    showGuncelleDialog: boolean = false;

    roles = [
        { label: 'Yönetici (Admin)', value: 'Admin' },
        { label: 'Personel (User)', value: 'User' }
    ];

    constructor(
        private accountService: AccountService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getAccounts();
    }

    getAccounts() {
        this.accountService.getAll().subscribe({
            next: (data) => {
                // Filter out Parent accounts from this list
                this.accountList = data.filter((acc: any) => acc.roleName !== 'Parent');
            },
            error: (error) => {
                console.error('An error occurred:', error);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Kullanıcı hesapları yüklenemedi.'
                });
            }
        });
    }

    ekle() {
        this.accountService.add(this.accountSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Kullanıcı hesabı başarıyla oluşturuldu.',
                });
                this.accountSaveModel = { username: '', email: '', password: '', roleName: 'User' };
                this.getAccounts();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: err.error?.message || err.message || 'Kullanıcı oluşturulurken bir hata oluştu.'
                });
            },
        });
    }

    guncelle() {
        this.accountService.update(this.accountUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Kullanıcı hesabı güncellendi.',
                });
                this.showGuncelleDialog = false;
                this.getAccounts();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: err.error?.message || err.message || 'Kullanıcı güncellenirken hata oluştu.'
                });
            },
        });
    }

    guncelleDialog(value: any) {
        this.accountUpdateModel = { ...value };
        this.showGuncelleDialog = true;
    }

    sil(id: any) {
        this.confirmationService.confirm({
            message: 'Bu kullanıcı hesabını kalıcı olarak silmek istediğinize emin misiniz? Bu işlem geri alınamaz.',
            header: 'Kullanıcı Sil',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.accountService.delete(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Kullanıcı silindi.',
                        });
                        this.getAccounts();
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Hata',
                            detail: err.error?.message || err.message || 'Kullanıcı silinirken hata oluştu.'
                        });
                    },
                });
            }
        });
    }
}
