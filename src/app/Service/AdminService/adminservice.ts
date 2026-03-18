import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Adminservice {
  constructor(private http: HttpClient) {}

  GetAllCourses() {
    return this.http.get('https://localhost:44385/api/Admin/GetAllCourses');
  }

  Publishcourse(courseId: number) {
    return this.http.post(`https://localhost:44385/api/Admin/PublishCourse`, courseId);
  }

  DeleteCourseById(courseId: number) {
    return this.http.post(
      `https://localhost:44385/api/Admin/DeleteCourseWiseId/courses/${courseId}/delete`,
      {},
    );
  }

  GetAllPayments() {
    return this.http.get<any[]>('https://localhost:44385/api/Admin/GetAllPayments/payments');
  }

  GetPaymentDetail(id: number) {
    return this.http.get<any>(`https://localhost:44385/api/Admin/GetPaymentDetail/payments/${id}`);
  }

  CheckPayment(paymentId: string) {
    return this.http.get<any>(
      `https://localhost:44385/api/Admin/CheckPayment/payments/check/${paymentId}`,
    );
  }

  // exams
  getAllExams() {
    return this.http.get<any[]>('https://localhost:44385/api/Admin/GetAllExams/exams');
  }

  deleteExam(id: number) {
    return this.http.delete<any>(`https://localhost:44385/api/Admin/DeleteExam/exams/${id}`);
  }

  getStudentsByExam(id: number) {
    return this.http.get<any[]>(`https://localhost:44385/api/Admin/GetStudentsByExam/exams/${id}/students`);
  }
}
