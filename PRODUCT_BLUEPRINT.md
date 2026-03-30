# Product Blueprint: my-bookkeeping

## Core Purpose
A mobile-first web application for personal expense and income tracking, inspired by WeChat Bookkeeping.

## Target Audience
Users who want a simple, intuitive way to track their daily finances on mobile devices.

## Key Features
1. **Transaction Management**
   - Create: Add new income/expense records with amount, category, date, and notes
   - Read: View all transactions in a list with filtering capabilities
   - Update: Edit existing transaction details
   - Delete: Remove unwanted transactions
   - Statistics: Visual reports showing spending trends, category breakdowns, and income vs expenses

2. **Data Persistence**
   - Local storage for offline functionality
   - Data export capability

3. **Mobile-First Design**
   - Touch-friendly interface
   - Responsive layout for all screen sizes
   - Optimized for mobile devices

## User Flow
1. **Landing Page**
   - Overview of current financial status
   - Quick access to add new transactions
   - Navigation to transaction list and statistics

2. **Add Transaction Flow**
   - Select transaction type (Income/Expense)
   - Enter amount
   - Choose category from predefined list
   - Select date (default: today)
   - Add optional notes
   - Save transaction

3. **Transaction List Flow**
   - Scroll through all transactions
   - Filter by date range, category, or type
   - Tap on a transaction to view details
   - Edit or delete transactions from detail view

4. **Statistics Flow**
   - View spending breakdown by category
   - See income vs expense comparison
   - View trends over time (daily, weekly, monthly)

## Technology Stack
- Frontend: HTML, CSS, JavaScript
- Framework: React (for interactive UI)
- State Management: React hooks
- Data Persistence: Local Storage
- Styling: CSS Modules or Tailwind CSS
- Build Tool: Vite (for fast development and deployment)

## Deployment
- Local testing: Vite dev server
- Production deployment: Vercel.com