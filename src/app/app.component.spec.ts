import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { ApiService } from './services/api.service';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let apiService: ApiService;
  let httpMock: HttpTestingController;

  const mockExams: any[] = [
    {
      id: 1,
      question: 'จงได้ร้อยละของตัวเลขต่อ',
      option1: '3',
      option2: '5',
      option3: '9',
      option4: '11'
    },
    {
      id: 2,
      question: 'คำถามที่ 2',
      option1: 'ตัวเลือก 1',
      option2: 'ตัวเลือก 2',
      option3: 'ตัวเลือก 3',
      option4: 'ตัวเลือก 4'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, HttpClientTestingModule, CommonModule, FormsModule],
      providers: [ApiService]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    apiService = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // ========== Component Initialization Tests ==========
  describe('Component Initialization', () => {
    it('should create the app component', () => {
      expect(component).toBeTruthy();
    });

    it('should have correct initial title', () => {
      expect(component.title).toEqual('angular-fe-exam');
    });

    it('should initialize with default question', () => {
      expect(component.questions.length).toBeGreaterThan(0);
    });

    it('should initialize modal visibility as false', () => {
      expect(component.showIT082Modal).toBeFalsy();
    });

    it('should initialize answer fields as empty strings', () => {
      expect(component.answers.answer1).toBe('');
      expect(component.answers.answer2).toBe('');
      expect(component.answers.answer3).toBe('');
      expect(component.answers.answer4).toBe('');
      expect(component.answers.answer5).toBe('');
    });

    it('should initialize loading as false', () => {
      expect(component.loading).toBeFalsy();
    });

    it('should initialize error as null', () => {
      expect(component.error).toBeNull();
    });

    it('should initialize success as null', () => {
      expect(component.success).toBeNull();
    });
  });

  // ========== loadExams Tests ==========
  describe('loadExams()', () => {
    it('should load exams successfully', () => {
      component.loadExams();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      expect(req.request.method).toBe('GET');
      req.flush(mockExams);

      expect(component.questions.length).toBe(2);
      expect(component.loading).toBeFalsy();
      expect(component.error).toBeNull();
    });

    it('should set loading to true when loadExams is called', () => {
      component.loadExams();
      expect(component.loading).toBeTruthy();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush([]);
    });

    it('should transform exam data to questions format', () => {
      component.loadExams();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush(mockExams);

      expect(component.questions[0].title).toContain('1.');
      expect(component.questions[0].options.length).toBe(4);
      expect(component.questions[0].options[0].label).toBe('3');
    });

    it('should add running numbers to questions', () => {
      component.loadExams();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush(mockExams);

      expect(component.questions[0].title).toContain('1.');
      expect(component.questions[1].title).toContain('2.');
    });

    it('should handle null or undefined exams response', () => {
      component.loadExams();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush(null);

      expect(component.questions).toEqual([]);
      expect(component.loading).toBeFalsy();
    });

    it('should handle error when loading exams fails', () => {
      component.loadExams();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.error(new ErrorEvent('Network error'));

      expect(component.loading).toBeFalsy();
      expect(component.error).toContain('ไม่สามารถโหลดข้อสอบได้');
      expect(component.questions).toEqual([]);
    });
  });

  // ========== selectOption Tests ==========
  describe('selectOption()', () => {
    it('should select an option', () => {
      const question = component.questions[0];
      const option = question.options[0];

      component.selectOption(question, option);

      expect(option.selected).toBeTruthy();
    });

    it('should deselect other options when selecting one', () => {
      const question = component.questions[0];
      const option1 = question.options[0];
      const option2 = question.options[1];

      option1.selected = true;
      component.selectOption(question, option2);

      expect(option1.selected).toBeFalsy();
      expect(option2.selected).toBeTruthy();
    });
  });

  // ========== deleteQuestion Tests ==========
  describe('deleteQuestion()', () => {
    beforeEach(() => {
      component.questions = mockExams.map((exam, index) => ({
        id: exam.id,
        title: `${index + 1}. ${exam.question}`,
        required: true,
        options: [
          { id: 1, label: exam.option1, selected: false },
          { id: 2, label: exam.option2, selected: false },
          { id: 3, label: exam.option3, selected: false },
          { id: 4, label: exam.option4, selected: false }
        ]
      }));
    });

    it('should delete question from API', () => {
      component.deleteQuestion(1);

      const req = httpMock.expectOne('http://localhost:5000/api/Exams/1');
      expect(req.request.method).toBe('DELETE');
      req.flush({});

      expect(component.success).toContain('ลบข้อสอบสำเร็จ');
    });

    it('should remove question from local list after successful delete', () => {
      component.deleteQuestion(1);

      const req = httpMock.expectOne('http://localhost:5000/api/Exams/1');
      req.flush({});

      expect(component.questions.length).toBe(1);
    });

    it('should reorder running numbers after deletion', (done) => {
      component.deleteQuestion(1);

      const req = httpMock.expectOne('http://localhost:5000/api/Exams/1');
      req.flush({});

      setTimeout(() => {
        expect(component.questions[0].title).toContain('1.');
        done();
      }, 100);
    });

    it('should show error when deletion fails', () => {
      component.deleteQuestion(1);

      const req = httpMock.expectOne('http://localhost:5000/api/Exams/1');
      req.error(new ErrorEvent('Network error'));

      expect(component.error).toContain('เกิดข้อผิดพลาดในการลบข้อสอบ');
    });
  });

  // ========== addExam Tests ==========
  describe('addExam()', () => {
    it('should show modal when addExam is called', () => {
      component.showIT082Modal = false;
      component.addExam();

      expect(component.showIT082Modal).toBeTruthy();
    });

    it('should clear error when opening modal', () => {
      component.error = 'Some error';
      component.addExam();

      expect(component.error).toBeNull();
    });
  });

  // ========== closeIT082Modal Tests ==========
  describe('closeIT082Modal()', () => {
    it('should hide modal when closeIT082Modal is called', () => {
      component.showIT082Modal = true;
      component.closeIT082Modal();

      expect(component.showIT082Modal).toBeFalsy();
    });

    it('should reset answers when closing modal', () => {
      component.answers = {
        answer1: 'test1',
        answer2: 'test2',
        answer3: 'test3',
        answer4: 'test4',
        answer5: 'test5'
      };
      component.closeIT082Modal();

      expect(component.answers.answer1).toBe('');
      expect(component.answers.answer2).toBe('');
      expect(component.answers.answer3).toBe('');
      expect(component.answers.answer4).toBe('');
      expect(component.answers.answer5).toBe('');
    });
  });

  // ========== submitIT082 Tests ==========
  describe('submitIT082()', () => {
    beforeEach(() => {
      component.answers = {
        answer1: 'Test Question',
        answer2: 'Option 1',
        answer3: 'Option 2',
        answer4: 'Option 3',
        answer5: 'Option 4'
      };
    });

    it('should create exam successfully', () => {
      component.submitIT082();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      expect(req.request.method).toBe('POST');
      expect(req.request.body.question).toBe('Test Question');
      expect(req.request.body.option1).toBe('Option 1');

      req.flush({ id: 3, ...req.request.body });

      expect(component.loading).toBeFalsy();
    });

    it('should send correct data to API', () => {
      component.submitIT082();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      const expectedData = {
        question: 'Test Question',
        option1: 'Option 1',
        option2: 'Option 2',
        option3: 'Option 3',
        option4: 'Option 4'
      };

      expect(req.request.body).toEqual(expectedData);
      req.flush({ id: 3, ...req.request.body });
    });

    it('should set loading to true during submission', () => {
      component.submitIT082();
      expect(component.loading).toBeTruthy();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush({ id: 3, ...req.request.body });
    });

    it('should handle error during submission', () => {
      component.submitIT082();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.error(new ErrorEvent('Network error'));

      expect(component.error).toContain('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
      expect(component.loading).toBeFalsy();
    });
  });

  // ========== ngOnInit Tests ==========
  describe('ngOnInit()', () => {
    it('should load exams on component initialization', () => {
      fixture.detectChanges();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush(mockExams);

      expect(component.questions.length).toBe(2);
    });
  });

  // ========== Form Reset Tests ==========
  describe('Form Reset Methods', () => {
    it('should reset answers', () => {
      component.answers = {
        answer1: 'test1',
        answer2: 'test2',
        answer3: 'test3',
        answer4: 'test4',
        answer5: 'test5'
      };

      component['resetAnswers']();

      expect(component.answers.answer1).toBe('');
      expect(component.answers.answer2).toBe('');
      expect(component.answers.answer3).toBe('');
      expect(component.answers.answer4).toBe('');
      expect(component.answers.answer5).toBe('');
    });
  });

  // ========== Question Option Tests ==========
  describe('Question Options', () => {
    it('should have 4 options per question', () => {
      component.loadExams();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush(mockExams);

      component.questions.forEach(question => {
        expect(question.options.length).toBe(4);
      });
    });

    it('should initialize all options with selected false', () => {
      component.loadExams();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      req.flush(mockExams);

      component.questions.forEach(question => {
        question.options.forEach(option => {
          expect(option.selected).toBeFalsy();
        });
      });
    });
  });
});
