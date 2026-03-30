# my-bookkeeping

A mobile-first web application for personal expense and income tracking, inspired by WeChat Bookkeeping.

## Features

- ✅ **Transaction Management**: Create, Read, Update, Delete (CRUD) operations for financial transactions
- ✅ **Income/Expense Tracking**: Easily categorize and track both income and expenses
- ✅ **Real-time Statistics**: View quick stats for income, expenses, and balance
- ✅ **Category Breakdown**: Visual representation of spending by category
- ✅ **Mobile-First Design**: Optimized for all mobile device screen sizes
- ✅ **Responsive Layout**: Seamlessly adapts between mobile, tablet, and desktop views
- ✅ **Dark Mode Support**: Automatically adapts to system preferences
- ✅ **Data Persistence**: Local storage for offline functionality

## Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS (Mobile-first responsive design)
- **State Management**: React Hooks
- **Data Persistence**: Local Storage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm, yarn, or pnpm

### Installation

1. Clone the repository or download the project files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running the Application

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The built files will be in the `dist` directory.

### Previewing the Production Build

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

## Deployment to Vercel

1. Create a Vercel account at [vercel.com](https://vercel.com)
2. Install the Vercel CLI:

```bash
npm install -g vercel
```

3. Deploy the application:

```bash
vercel
```

Follow the prompts to deploy your application.

Alternatively, you can deploy directly from GitHub by connecting your repository to Vercel.

## Usage

### Adding a Transaction

1. Click the "+" button at the bottom right corner
2. Select transaction type (Income/Expense)
3. Enter the amount
4. Choose a category
5. Select the date (default: today)
6. Add optional notes
7. Click "Save"

### Editing a Transaction

1. Find the transaction in the list
2. Click the "Edit" button
3. Make the necessary changes
4. Click "Save"

### Deleting a Transaction

1. Find the transaction in the list
2. Click the "Delete" button

### Viewing Statistics

- The main screen displays quick stats for income, expenses, and balance
- Below the quick stats, you'll find a category breakdown showing spending distribution

## Project Structure

```
my-bookkeeping/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styling
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styling
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Project dependencies and scripts
└── README.md           # This file
```

## License

MIT