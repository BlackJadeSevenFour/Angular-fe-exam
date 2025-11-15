import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Exam {
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:5000/api';
  constructor(private http: HttpClient) { }

  get<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`);
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, data);
  }

  put<T>(endpoint: string, data: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}`, data);
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`);
  }

  patch<T>(endpoint: string, data: any): Observable<T> {
    return this.http.patch<T>(`${this.baseUrl}/${endpoint}`, data);
  }

  // Exams API Methods
  getExams(): Observable<any[]> {
    return this.get<any[]>('Exams');
  }

  getExamById(id: number): Observable<any> {
    return this.get<any>(`Exams/${id}`);
  }

  createExam(examData: any): Observable<any> {
    return this.post<any>('Exams', examData);
  }

  updateExam(id: number, examData: any): Observable<any> {
    return this.put<any>(`Exams/${id}`, examData);
  }

  deleteExam(id: number): Observable<any> {
    return this.delete<any>(`Exams/${id}`);
  }

  getExamByNumber(number: number): Observable<any> {
    return this.get<any>(`Exams/number/${number}`);
  }

  deleteExamByNumber(number: number): Observable<any> {
    return this.delete<any>(`Exams/number/${number}`);
  }

  getExamCount(): Observable<number> {
    return this.get<number>('Exams/count/total');
  }
}
