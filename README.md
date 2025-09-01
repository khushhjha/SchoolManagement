# School Management System

A Next.js application for managing school data with MySQL database.

## Features

- Add schools with form validation
- Display schools in responsive grid layout
- Image upload functionality
- MySQL database integration

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup MySQL Database**
   - Create a MySQL database named `school_db`
   - Run the SQL commands from `database.sql` file
   - Update database credentials in `lib/db.js`

3. **Run the Application**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Open http://localhost:3000
   - Navigate to "Add School" to add new schools
   - Navigate to "View Schools" to see all schools

## Project Structure

- `/app/addSchool/page.jsx` - Form to add new schools
- `/app/showSchools/page.jsx` - Display schools in grid layout
- `/app/api/schools/route.js` - API endpoints for CRUD operations
- `/lib/db.js` - Database connection configuration
- `/public/schoolImages/` - Folder for uploaded school images

## Technologies Used

- Next.js 14
- React Hook Form
- MySQL
- Responsive CSS