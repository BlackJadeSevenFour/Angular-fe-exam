import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AnswerData {
  answer1: string;
  answer2: string;
  answer3: string;
  answer4: string;
}

@Component({
  selector: 'app-it-08-2',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main>
      <div class="container">
        <div class="form-header">
          <h1>IT-08-2</h1>
        </div>

        <div class="form-content">
          <div class="answer-section">
            <div class="answer-group">
              <label class="answer-label">คำถาม:</label>
              <input 
                type="text" 
                class="answer-input"
                [(ngModel)]="answers.answer1" 
                placeholder=""
              >
            </div>

            <div class="answer-group">
              <label class="answer-label">คำตอบ 1:</label>
              <input 
                type="text" 
                class="answer-input"
                [(ngModel)]="answers.answer2"
                placeholder=""
              >
            </div>

            <div class="answer-group">
              <label class="answer-label">คำตอบ 2:</label>
              <input 
                type="text" 
                class="answer-input"
                [(ngModel)]="answers.answer3"
                placeholder=""
              >
            </div>

            <div class="answer-group">
              <label class="answer-label">คำตอบ 3:</label>
              <input 
                type="text" 
                class="answer-input"
                [(ngModel)]="answers.answer4"
                placeholder=""
              >
            </div>

            <div class="answer-group">
              <label class="answer-label">คำตอบ 4:</label>
              <input 
                type="text" 
                class="answer-input"
                placeholder=""
              >
            </div>
          </div>

          <div class="button-group">
            <button class="btn btn-back" (click)="goBack()">
              กลับ
            </button>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: [`
    :host {
      --green-primary: #22c55e;
      --blue-primary: #3b82f6;
      --red-primary: #ef4444;
      --gray-900: #111827;
      --gray-700: #374151;
      --gray-400: #d1d5db;
      --gray-100: #f3f4f6;
      --gray-50: #f9fafb;
    }

    main {
      width: 100%;
      min-height: 100vh;
      padding: 1.5rem 1rem;
      background-color: var(--gray-100);
      font-family: Arial, sans-serif;
    }

    .container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      border: 2px solid var(--gray-400);
      border-radius: 4px;
      overflow: hidden;
    }

    .form-header {
      background-color: var(--green-primary);
      color: white;
      padding: 1rem;
      text-align: center;
    }

    .form-header h1 {
      margin: 0;
      font-size: 1.3rem;
      font-weight: bold;
    }

    .form-content {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .answer-section {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .answer-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .answer-label {
      font-weight: bold;
      color: var(--gray-900);
      font-size: 0.95rem;
    }

    .answer-input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid var(--gray-400);
      border-radius: 4px;
      font-size: 0.9rem;
      font-family: inherit;
      box-sizing: border-box;
    }

    .answer-input:focus {
      outline: none;
      border-color: var(--blue-primary);
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
    }

    .answer-input::placeholder {
      color: #d4a574;
    }

    .button-group {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--gray-400);
    }

    .btn {
      padding: 0.7rem 1.5rem;
      border: none;
      border-radius: 4px;
      font-weight: bold;
      cursor: pointer;
      font-size: 0.95rem;
      transition: all 0.2s;
    }

    .btn-back {
      background-color: var(--blue-primary);
      color: white;
      min-width: 120px;
    }

    .btn-back:hover {
      background-color: #2563eb;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .btn-back:active {
      transform: translateY(1px);
    }
  `]
})
export class IT082Component implements OnInit {
  answers: AnswerData = {
    answer1: '',
    answer2: '',
    answer3: '',
    answer4: ''
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Initialize component
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
