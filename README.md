# Angular LTS App with Exam Management API

## 💻 Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **Angular CLI** (optional, but recommended)

### Steps

1. **Clone or Download** the project
   ```bash
   cd Angular-fe-exam
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Install Angular CLI** (if not already installed)
   ```bash
   npm install -g @angular/cli
   ```

---

## 🎯 Quick Start

### Start the Development Server

```bash
npm start
```

or

```bash
ng serve
```

The application will be available at `http://localhost:4200/`

### Load Exams

1. Click the **"Load Exams"** button on the main page
2. Exams will be fetched from the API and displayed in a list



## 📖 Usage Guide

### Loading Exams

```typescript
// Automatically called on component initialization
// Or manually trigger with:
this.loadExams();
```

**Validation:**
- All required fields must be filled
- Question field must not be empty
- All answer options must be provided
- Correct answer must be selected
- Shows error message if validation fails
---

## 🔧 API Service Configuration

### File Location
`src/app/services/api.service.ts`

### Update Base URL

```typescript
private baseUrl = 'http://localhost:5000/api'; // Change this to your API
```

### Available Methods

#### Generic Methods
```typescript
// GET request
this.apiService.get<T>(endpoint: string): Observable<T>

// POST request
this.apiService.post<T>(endpoint: string, data: any): Observable<T>

// PUT request
this.apiService.put<T>(endpoint: string, data: any): Observable<T>

// PATCH request
this.apiService.patch<T>(endpoint: string, data: any): Observable<T>

// DELETE request
this.apiService.delete<T>(endpoint: string): Observable<T>
```

## 🧪 Testing

### Run Tests

```bash
npm test
```

or

```bash
ng test
```

### Test Coverage

The project includes **35+ unit tests** covering:

- ✅ Component initialization
- ✅ HTML rendering
- ✅ Exams loading
- ✅ Exams creation
- ✅ Form toggling
- ✅ Form validation
- ✅ Error handling
- ✅ Form binding

### Sample Test

```typescript
    it('should create exam successfully', () => {
      component.submitIT082();

      const req = httpMock.expectOne('http://localhost:5000/api/Exams');
      expect(req.request.method).toBe('POST');
      expect(req.request.body.question).toBe('Test Question');
      expect(req.request.body.option1).toBe('Option 1');

      req.flush({ id: 3, ...req.request.body });

      expect(component.loading).toBeFalsy();
    });
```

---

## 🔨 Build & Deployment

### Development Build

```bash
ng serve
```
Runs the app on `http://localhost:4200/`

### Production Build

```bash
ng build --configuration production
```

Build artifacts will be stored in the `dist/` directory.

### Deploy to Production

1. Build the project:
   ```bash
   ng build --configuration production
   ```

2. Deploy the `dist/` folder to your hosting service:
   - Vercel
   - Netlify
   - Firebase Hosting
   - AWS S3
   - Or any static hosting service

---

## 🐛 Troubleshooting

### Issue: "Cannot find module '@angular/core'"
**Solution:** Run `npm install`

### Issue: API Connection Error
**Solution:** 
- Check if backend server is running on `http://localhost:5000`
- Update the `baseUrl` in `src/app/services/api.service.ts`
- Check browser console for CORS errors

### Issue: Form not showing
**Solution:**
- Ensure `FormsModule` is imported in `app.component.ts`
- Check if `showCreateForm` is set to `true`

### Issue: Tests failing
**Solution:**
- Run `npm install` to update dependencies
- Run `ng test --watch=false` to run tests once
- Check for any TypeScript compilation errors

### Issue: Port 4200 already in use
**Solution:**
```bash
ng serve --port 4300
```

---

## 📚 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular CLI Documentation](https://angular.io/cli)
- [RxJS Documentation](https://rxjs.dev/)
- [Angular Testing Guide](https://angular.io/guide/testing)

---

## 👨‍💻 Development Commands

```bash
# Start development server
npm start

# Run tests
npm test

# Build project
npm run build

# Generate component
ng generate component component-name

# Generate service
ng generate service service-name

# Lint code
ng lint
```

---
