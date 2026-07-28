export class BranchDto {
    id?: any;
    name?: string;
    address?: string | null;
    phone?: string | null;
    email?: string | null;
    eklemeTarihi?: any;
}

export class CreateBranchDto {
    name?: string;
    address?: string | null;
    phone?: string | null;
    email?: string | null;
    ekleyenKullaniciId?: any | null;
}

export class UpdateBranchDto {
    id?: any;
    name?: string;
    address?: string | null;
    phone?: string | null;
    email?: string | null;
    guncelleyenKullaniciId?: any | null;
}
