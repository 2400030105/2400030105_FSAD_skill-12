# STUDENTFLIX - Student Management System

A modern, beautifully styled React application for managing and organizing student information.

## Features

✨ **Beautiful UI** - Modern dark-themed design with gradient effects and smooth animations
📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
⚡ **Fast & Efficient** - Built with React for optimal performance
🎨 **Stunning Styling** - Netflix-inspired dark theme with vibrant red and orange accents

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your backend API (make sure it's running on `http://localhost:8080`)

## Running the Application

Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite

## Project Structure

```
student-management-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddStudent.js     - Form to add new students
│   │   ├── StudentList.js    - Display all students
│   │   └── Navbar.js         - Navigation bar
│   ├── services/
│   │   └── StudentService.js - API calls
│   ├── App.js                - Main app component
│   ├── App.css               - Main styling
│   ├── index.js              - Entry point
│   └── index.css             - Global styles
└── package.json
```

## API Endpoints

The app connects to a backend API with the following endpoints:

- `GET /api/students` - Get all students
- `POST /api/students` - Add a new student
- `DELETE /api/students/:id` - Delete a student

## Technologies Used

- React 18
- React Router DOM v6
- Axios
- CSS3 (Gradients, Animations, Flexbox, Grid)

## Styling Highlights

- **Gradient Backgrounds** - Smooth color transitions
- **Glassmorphism** - Frosted glass effect with backdrop filters
- **Smooth Animations** - Fade-in, slide-up, and hover effects
- **Loading States** - Spinner animation for async operations
- **Error Handling** - User-friendly error messages
- **Dark Theme** - Easy on the eyes with modern aesthetics

## Responsive Design

The app is fully responsive with breakpoints at:
- Desktop (>1024px)
- Tablet (768px - 1024px)
- Mobile (<768px)
- Small Mobile (<480px)

## Font & Colors

- **Primary Colors**: #e94560 (Red), #f97316 (Orange)
- **Background**: Dark purple gradient (#0f0c29, #302b63, #24243e)
- **Text**: Light gray (#f0f0f0)
- **Accents**: Various shades of purple and blue

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

Built with ❤️ for modern student management
