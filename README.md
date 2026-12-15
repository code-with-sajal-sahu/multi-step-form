# Advanced Multi-Step Form System

A reusable, scalable, and dynamic multi-step form system built using the MERN stack, TypeScript, React Hook Form, Zod, and Tailwind CSS.

The project demonstrates how to build a structured, user-friendly form workflow with step-wise validation, centralized form state management, reusable components, and backend integration.

## 📌 Project Overview

The **Advanced Multi-Step Form System** is designed to simplify the development of complex forms by dividing them into multiple logical steps.

Instead of presenting users with a large form containing numerous fields, the application provides a guided experience where users complete one section at a time.

The primary use case for this project is an **Employee Onboarding System**, where employees provide personal information, address details, professional information, documents, and account preferences through a structured onboarding workflow.

The system is designed with reusability and scalability in mind so that the same multi-step form architecture can be adapted for different use cases, such as:

- Employee Onboarding
- Job Application Forms
- Student Registration
- Customer Registration
- Insurance Application Forms
- Loan Application Forms
- Profile Creation Workflows

## 🎯 Project Objectives

The main objectives of this project are:

- Build a reusable and scalable multi-step form architecture.
- Implement centralized form state management across multiple steps.
- Implement step-wise validation instead of validating the entire form at once.
- Prevent data loss when navigating between different steps.
- Create reusable form components and maintain clean code architecture.
- Implement client-side and server-side validation.
- Integrate frontend and backend using REST APIs.
- Store and manage form submissions using MongoDB.
- Follow TypeScript best practices for type safety.
- Understand real-world form management patterns used in production applications.

## ✨ Key Features

### 1. Multi-Step Form Navigation
- Divide a complex form into multiple logical steps.
- Navigate between steps using Next and Previous buttons.
- Display the current step and overall progress.
- Prevent users from proceeding when the current step contains validation errors.

### 2. Centralized Form State Management
- Use React Hook Form to manage form state.
- Share form data across components using `FormProvider` and `useFormContext()`.
- Preserve entered values when navigating between steps.
- Maintain a single form data object throughout the onboarding process.

### 3. Step-Wise Validation
- Implement schema-based validation using Zod.
- Integrate Zod with React Hook Form.
- Validate only the fields belonging to the current step.
- Display meaningful validation messages.
- Validate the complete form before final submission.

### 4. Employee Onboarding Workflow

The onboarding process is divided into seven steps:

| Step | Section | Description |
|---|---|---|
| 1 | Personal Information | Basic employee details |
| 2 | Address Information | Current and permanent address |
| 3 | Professional Information | Employment and professional details |
| 4 | Additional Information | Additional employee information |
| 5 | Documents | Employee document information and uploads |
| 6 | Account & Preferences | Account details and preferences |
| 7 | Review & Submit | Review entered information and submit the form |

### 5. Reusable Components
- Reusable input components.
- Reusable form fields.
- Common navigation buttons.
- Progress indicator.
- Step-specific form components.
- Centralized validation schemas.

### 6. Backend Integration
- REST API integration using Axios.
- Backend API development using Node.js and Express.js.
- Request validation and error handling.
- MongoDB integration using Mongoose.
- Persist employee onboarding submissions.

## 🛠️ Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS v4
- React Hook Form
- Zod
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Testing
- Vitest
- React Testing Library

## 🏗️ Application Architecture

The application follows a component-based architecture with centralized form state management.

### Form State Management

The project uses a single React Hook Form instance at the parent-level `EmployeeOnboarding` component.

The form instance is shared with child components through:

- `FormProvider`
- `useFormContext()`

The `shouldUnregister: false` configuration ensures that field values are preserved when components belonging to previous steps are unmounted.

### Step Validation Flow

1. User fills in the current step.
2. User clicks the Next button.
3. The application triggers validation for the current step's fields using React Hook Form's `trigger()` method.
4. If validation succeeds, the application navigates to the next step.
5. If validation fails, appropriate error messages are displayed.
6. On the final step, the complete form data is validated and submitted.

### Form Submission

All step data is maintained in a single form state.

On final submission, the application produces a complete `EmployeeFormData` object, which can be sent to the backend API for processing and storage.

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd multi-step-form
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
DB_URI=mongodb://127.0.0.1:27017/employee_onboarding
```

Start the backend using the development script configured in `package.json`.

## 🧪 Testing

The project uses Vitest and React Testing Library for frontend testing.

Testing focuses on:

- Form field validation.
- Step navigation.
- Preserving form values between steps.
- Preventing navigation when validation fails.
- Final form submission.
- Component behavior.

## 🔐 Validation Strategy

The application uses Zod for defining validation schemas and React Hook Form for managing form state and validation execution.

This separation provides:

- Centralized validation rules.
- Reusable schemas.
- Type-safe form data.
- Consistent validation behavior.
- Easier maintenance as the form grows.

## 🚀 Future Enhancements

Potential improvements planned for the project:

- Dynamic step configuration.
- Conditional form fields.
- Dynamic field rendering.
- Save progress and resume later.
- Draft submission functionality.
- File upload with preview.
- Dependent dropdowns.
- Backend validation.
- Authentication and authorization.
- Form submission tracking.
- Unit and integration test coverage.
- Improved accessibility and responsive UI.

## 💡 Learning Outcomes

Through this project, the following concepts are explored:

- Advanced React component architecture.
- React Hook Form fundamentals and advanced usage.
- Context-based form state management.
- Zod schema validation.
- TypeScript interfaces, types, and generics.
- Reusable and scalable component design.
- REST API integration.
- MongoDB data modeling.
- Backend architecture using Express.js.
- Form validation and submission workflows.
- Testing React applications.

## 🤝 Contribution

Contributions, suggestions, and improvements are welcome.

If you find a bug or have an idea for improving the architecture, feel free to open an issue or submit a pull request.

## 📄 License

This project is intended for learning, experimentation, and demonstrating real-world multi-step form development concepts.

---

**Built with ❤️ using the MERN Stack and TypeScript.**