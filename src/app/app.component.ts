import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './services/api.service';

interface QuestionOption {
  id: number;
  label: string;
  selected: boolean;
}

interface Question {
  id: number;
  title: string;
  required: boolean;
  options: QuestionOption[];
}

interface AnswerData {
  answer1: string;
  answer2: string;
  answer3: string;
  answer4: string;
  answer5: string;
}

@Component({
    selector: 'app-root',
    imports: [CommonModule, FormsModule],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'angular-fe-exam';
  
  // Left panel - Questions with options
  questions: Question[] = [
    {
      id: 1,
      title: '1. จงได้ร้อยละของตัวเลขต่อ',
      required: true,
      options: [
        { id: 1, label: '3', selected: false },
        { id: 2, label: '5', selected: false },
        { id: 3, label: '9', selected: false },
        { id: 4, label: '11', selected: false }
      ]
    }
  ];

  // IT-08-2 modal state and data
  showIT082Modal = false;
  answers: AnswerData = {
    answer1: '',
    answer2: '',
    answer3: '',
    answer4: '',
    answer5: ''
  };

  loading = false;
  error: string | null = null;
  success: string | null = null;
  apiConnected = false;

  constructor(private router: Router, private apiService: ApiService) {}

  ngOnInit(): void {
    // Load exams from API
    this.loadExams();
  }

  loadExams(): void {
    this.loading = true;
    this.apiService.getExams().subscribe({
      next: (exams) => {
        // Handle if exams is null or undefined
        if (!exams || !Array.isArray(exams)) {
          this.questions = [];
          this.loading = false;
          this.apiConnected = true;
          return;
        }
        
        // Transform exams data to questions format
        this.questions = exams.map((exam, index) => ({
          id: exam.id || index + 1,
          title: `${index + 1}. ${exam.question || ''}`,
          required: true,
          options: [
            { id: 1, label: exam.option1 || '', selected: false },
            { id: 2, label: exam.option2 || '', selected: false },
            { id: 3, label: exam.option3 || '', selected: false },
            { id: 4, label: exam.option4 || '', selected: false }
          ]
        }));
        this.loading = false;
        this.apiConnected = true;
      },
      error: (error) => {
        console.error('Error loading exams:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        this.error = `ไม่สามารถโหลดข้อสอบได้ (${error.status || 'Please Run Exam Management API.'})`;       
        this.questions = [];
        this.loading = false;
        this.apiConnected = false;
      }
    });
  }

  selectOption(question: Question, option: QuestionOption): void {
    // Clear other selections in this question
    question.options.forEach(opt => opt.selected = false);
    // Select the clicked option
    option.selected = true;
    console.log(`Question ${question.id}: Selected ${option.label}`);
  }

  deleteQuestion(questionId: number): void {
    this.apiService.deleteExam(questionId).subscribe({
      next: () => {
        // Remove from local list
        this.questions = this.questions.filter(q => q.id !== questionId);
        // Reorder question titles with new running numbers
        this.questions.forEach((question, index) => {
          const originalTitle = question.title.replace(/^\d+\.\s/, '');
          question.title = `${index + 1}. ${originalTitle}`;
        });
        this.success = 'ลบข้อสอบสำเร็จ!';
        setTimeout(() => {
          this.success = null;
        }, 2000);
      },
      error: (error) => {
        this.error = 'เกิดข้อผิดพลาดในการลบข้อสอบ';
        console.error('Error deleting exam:', error);
        setTimeout(() => {
          this.error = null;
        }, 2000);
      }
    });
  }

  addExam(): void {
    // Show IT-08-2 modal without validation
    this.showIT082Modal = true;
    this.error = null;
  }

  closeIT082Modal(): void {
    this.showIT082Modal = false;
    this.resetAnswers();
  }

  submitIT082(): void {
    this.loading = true;
    this.error = null;
    this.success = null;

    const examData = {
      question: this.answers.answer1,
      option1: this.answers.answer2,
      option2: this.answers.answer3,
      option3: this.answers.answer4,
      option4: this.answers.answer5
    };

    this.apiService.createExam(examData).subscribe({
      next: (response) => {
        this.success = 'บันทึกข้อมูลสำเร็จ!';
        this.loading = false;
        setTimeout(() => {
          this.closeIT082Modal();
          this.resetForm();
          this.loadExams(); // Reload exams to show the new one
          this.success = null;
        }, 2000);
      },
      error: (error) => {
        this.error = 'เกิดข้อผิดพลาดในการบันทึกข้อมูล';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  onReset(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.questions.forEach(q => {
      q.options.forEach(opt => opt.selected = false);
    });
    this.resetAnswers();
    this.error = null;
    this.success = null;
  }

  private resetAnswers(): void {
    this.answers = {
      answer1: '',
      answer2: '',
      answer3: '',
      answer4: '',
      answer5: ''
    };
  }
}
