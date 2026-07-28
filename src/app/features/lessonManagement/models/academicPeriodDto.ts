export class AcademicPeriodDto {
    id?: any;
    name?: string;
    startDate?: any;
    endDate?: any;
    eklemeTarihi?: any;
}

export class CreateAcademicPeriodDto {
    name?: string;
    startDate?: any;
    endDate?: any;
    ekleyenKullaniciId?: any | null;
}

export class UpdateAcademicPeriodDto {
    id?: any;
    name?: string;
    startDate?: any;
    endDate?: any;
    guncelleyenKullaniciId?: any | null;
}
