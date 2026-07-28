export class ClassroomDto {
    id?: any;
    name?: string;
    branchId?: any;
    branchName?: string;
    eklemeTarihi?: any;
}

export class CreateClassroomDto {
    name?: string;
    branchId?: any;
    ekleyenKullaniciId?: any | null;
}

export class UpdateClassroomDto {
    id?: any;
    name?: string;
    branchId?: any;
    guncelleyenKullaniciId?: any | null;
}
