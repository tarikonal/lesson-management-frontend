import { Component, OnInit } from '@angular/core';
// Theme
import {
    ConfirmationService,
    ConfirmEventType,
    MessageService,
} from 'primeng/api';
// My
import { ParentService } from '../../services/parent.service';
import { StudentService } from '../../services/student.service';
import { StudentDto } from '../../models/studentDto';
import { CreateStudentDto } from '../../models/createStudentDto';
import { UpdateStudentDto } from '../../models/updateStudentDto';
import { ParentDto } from '../../models/parentDto';
import { BranchService } from '../../services/branch.service';
import { BranchDto } from '../../models/branchDto';
import { ClassroomService } from '../../services/classroom.service';
import { ClassroomDto } from '../../models/classroomDto';

@Component({
    selector: 'app-student',
    templateUrl: './student.component.html',
})
export class StudentComponent implements OnInit {
    parentList: ParentDto[] = [];
    studentList: StudentDto[] = [];
    branchList: BranchDto[] = [];
    studentUpdateModel = new UpdateStudentDto();
    studentSaveModel = new CreateStudentDto();
    showGuncelleDialog: boolean = false;
    classroomList: ClassroomDto[] = [];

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

    genderList = [
        { label: 'Erkek', value: 'Erkek' },
        { label: 'Kadın', value: 'Kadın' }
    ];

    constructor(
        private studentService: StudentService,
        private parentService: ParentService,
        private branchService: BranchService,
        private classroomService: ClassroomService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}
    ngOnInit(): void {
        this.getStudents();
        this.getParents();
        this.getBranches();
        this.getClassrooms();
    }

    getClassrooms() {
        this.classroomService.getAllAsync().subscribe({
            next: (data) => {
                this.classroomList = data;
            },
            error: (err) => {
                console.error('Sınıflar yüklenemedi:', err);
            }
        });
    }

    getBranches() {
        this.branchService.getAllAsync().subscribe({
            next: (data) => {
                this.branchList = data;
            },
            error: (err) => {
                console.error('Şubeler yüklenemedi:', err);
            }
        });
    }

    getParents() {
        this.parentService.getAllAsync().subscribe(
            (data) => {
                this.parentList = data;
            },
            (error) => {
                console.log(error);
                if (error.status === 401) {
                    console.log(
                        'Unauthorized: Please provide valid credentials.'
                    );
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: 'Giriş Sayfasına Yönlendiriliyorsunuz',
                    });
                    window.location.href = 'http://localhost:4200/#';
                } else {
                    console.error('An error occurred:', error);
                }
            }
        );
    }

    getStudents() {
        this.studentService.getAllAsync().subscribe(
            (data) => {
                this.studentList = data; //.body
            },

            (error) => {
                if (error.status === 401) {
                    // Display error message for 401 status code
                    console.log(
                        'Unauthorized: Please provide valid credentials.'
                    );
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: 'Giriş Sayfasına Yönlendiriliyorsunuz',
                    });
                    //sessionStorage.clear();
                    // window.location.href =
                    //     'https://lessonManagement.tarikonal.com.tr';
                } else {
                    // Handle other error cases
                    console.error('An error occurred:', error);
                }
            }
        );
    }

    ekle() {
        this.studentService.addAsync(this.studentSaveModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: ' Eklendi.',
                });

                this.getStudents();
            },
            error: (err) => {
                //console.log(err);
                if (err.error.status === 400) {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: 'Eksik giriş yaptınız.',
                    });
                } else {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Hata',
                        detail: err.message,
                    });
                    console.error('An error occurred:', err);
                } //else
            },
        });
    }

    guncelle() {
        this.studentService.updateAsync(this.studentUpdateModel).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Başarılı',
                    detail: ' Güncellendi',
                });
                this.showGuncelleDialog = false;
                this.getStudents();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Hata',
                    detail: err.message,
                });
                console.error('An error occurred:', err);
            },
        });
    }

    guncelleDialog(value: any) {
        console.log(value);
        this.studentUpdateModel = { ...value };
        this.showGuncelleDialog = true;
    }

    sil(id: any) {
        this.confirmationService.confirm({
            message: 'Bu kaydı silmek istediğinize emin misiniz?',
            header: 'Silme İşlemi',
            icon: 'pi pi-info-circle',
            accept: () => {
                this.studentService.deleteAsync(id).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Başarılı',
                            detail: ' silme işlemi başarılı',
                        });
                        this.getStudents();
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Hata',
                            detail: err.message,
                        });
                        console.error('An error occurred:', err);
                    },
                });
            },
            reject: (type: any) => {
                switch (type) {
                    case ConfirmEventType.REJECT:
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Reddedildi',
                            detail: ' silme işlemini iptal ettiniz',
                        });
                        break;
                    case ConfirmEventType.CANCEL:
                        this.messageService.add({
                            severity: 'warn',
                            summary: 'İptal Edildi',
                            detail: ' silme işleminden çıktınız.',
                        });
                        break;
                }
            },
        });
    }
}
