export class LevelPriceDto {
    id?: any;
    level?: number;
    levelName?: string;
    price?: number;
    guncelleyenKullaniciId?: any | null;
    ekleyenKullaniciId?: any | null;
    eklemeTarihi?: any;
}

export class UpdateLevelPriceDto {
    id?: any;
    price?: number;
    guncelleyenKullaniciId?: any | null;
}
