export class ParentDto {
    id?: any;
    name?: string;
    tcKimlikNo?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    occupation?: string | null;
    portalUserId?: string | null;
    hasPortalAccess?: boolean;
    children?: ParentStudentDto[];
    eklemeTarihi?: any;
}

export class ParentStudentDto {
    studentId?: any;
    studentName?: string;
    relationshipType?: number;
    isPrimaryContact?: boolean;
    isFinancialResponsible?: boolean;
}

export class CreateParentDto {
    name?: string;
    tcKimlikNo?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    occupation?: string | null;
    ekleyenKullaniciId?: any | null;
    
    // Portal credentials
    createPortalAccount?: boolean = false;
    portalUsername?: string | null = '';
    portalPassword?: string | null = '';
}

export class UpdateParentDto {
    id?: any;
    name?: string;
    tcKimlikNo?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    occupation?: string | null;
    guncelleyenKullaniciId?: any | null;

    // Portal credentials
    createPortalAccount?: boolean = false;
    portalUsername?: string | null = '';
    portalPassword?: string | null = '';
    deletePortalAccount?: boolean = false;
}

export class AssignStudentDto {
    studentId?: any;
    relationshipType?: number;
    isPrimaryContact?: boolean;
    isFinancialResponsible?: boolean;
}
