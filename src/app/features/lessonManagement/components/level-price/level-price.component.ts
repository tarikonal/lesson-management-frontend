import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { LevelPriceService } from '../../services/level-price.service';
import { LevelPriceDto, UpdateLevelPriceDto } from '../../models/levelPriceDto';

@Component({
    selector: 'app-level-price',
    templateUrl: './level-price.component.html',
    providers: [ConfirmationService]
})
export class LevelPriceComponent implements OnInit {
    levelPrices: LevelPriceDto[] = [];
    levelPriceUpdateModel = new UpdateLevelPriceDto();
    showGuncelleDialog: boolean = false;
    selectedLevelName: string = '';
    
    levelPriceSaveModel = {
        level: null as number | null,
        price: null as number | null
    };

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
        private levelPriceService: LevelPriceService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.getLevelPrices();
    }

    getLevelPrices() {
        this.levelPriceService.getAllAsync().subscribe({
            next: (data) => {
                this.levelPrices = data;
                // Sort by level enum index
                this.levelPrices.sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
            },
            error: (err) => {
                console.error(err);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: 'Kur ücretleri yüklenirken bir hata oluştu.'
                });
            }
        });
    }

    guncelleDialog(item: LevelPriceDto) {
        this.levelPriceUpdateModel = {
            id: item.id,
            price: item.price,
            guncelleyenKullaniciId: null
        };
        this.selectedLevelName = item.levelName || '';
        this.showGuncelleDialog = true;
    }

    guncelle() {
        this.levelPriceService.updateAsync(this.levelPriceUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Kur ücreti başarıyla güncellendi.'
                });
                this.showGuncelleDialog = false;
                this.getLevelPrices();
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

    ekle() {
        if (this.levelPriceSaveModel.level === null || this.levelPriceSaveModel.price === null) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Uyarı',
                detail: 'Lütfen seviye ve fiyat alanlarını doldurun.'
            });
            return;
        }

        this.levelPriceService.addAsync(this.levelPriceSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: 'Kur ücret tanımı başarıyla eklendi.'
                });
                this.levelPriceSaveModel = { level: null, price: null };
                this.getLevelPrices();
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
            message: 'Bu kur ücret tanımını silmek istediğinize emin misiniz?',
            header: 'Kur Ücret Tanımını Sil',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.levelPriceService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: 'Kur ücret tanımı silindi.'
                        });
                        this.getLevelPrices();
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
        });
    }
}
