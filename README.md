# BachatBuddy - AI-Powered Personal Finance for Gig Workers

A modern personal finance management application built with Next.js 14, React 18, and TypeScript.

![BachatBuddy](https://img.shields.io/badge/version-2.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14.2.33-black)
![React](https://img.shields.io/badge/React-18.2.0-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)

## ✨ Features

### 🔐 Authentication
- User registration and login
- LocalStorage-based authentication
- Multi-user support with data isolation
- Secure session management

### 📊 Dashboard
- Real-time financial overview
- Income vs Expenses visualization
- Budget progress tracking
- Recent transactions
- Savings goals summary
- Interactive charts (Recharts)
- Instant updates (no delays!)

### 💰 Transaction Management
- Add income and expenses instantly
- Categorize transactions
- Search and filter functionality
- Edit and delete transactions
- Real-time balance calculation
- Date-based filtering

### 📈 Budget Planning
- Create budgets for different categories
- Real-time budget tracking
- Visual progress indicators
- Budget vs actual spending comparison
- Monthly budget management

### 🎯 Savings Goals
- Set and track multiple savings goals
- Visual progress tracking
- Add contributions to goals
- Target date tracking
- Completion celebrations

### 🧠 Insights & Goals
- Recurring expense detection
- Safe-to-spend calculator
- Income trend analysis
- Custom event tracking (birthdays, festivals)
- Financial milestones
- Compassionate messaging
- Learning modules

### 📑 Reports & Analytics
- Detailed financial reports
- Income vs Expenses trends
- Category-wise breakdowns
- Monthly comparisons
- Interactive visualizations
- Last 6 months analysis

### 👤 Profile Management
- Update profile information
- Account settings
- User preferences

## 🛠️ Tech Stack

- **Framework**: Next.js 14.2.33 (App Router)
- **Frontend**: React 18.2.0
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 3.4.1
- **Charts**: Recharts 2.10.3
- **Icons**: Lucide React 0.294.0
- **Animations**: Framer Motion 12.23.24
- **Date Handling**: date-fns 2.30.0
- **Storage**: Browser localStorage (no backend required!)

## 🚀 Installation

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Setup

1. Navigate to the Next.js app directory:
```bash
cd BachatBuddy/next-app
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create `.env.local` file for AI features:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3001
OPENAI_API_KEY=your-openai-api-key-here  # Optional for AI Coach
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3001](http://localhost:3001) in your browser

## 📖 Usage

### Getting Started

1. **Sign Up**: Click "Sign Up" and create account with any email
2. **Sample Data**: New users automatically get sample transactions, budgets, and savings goals
3. **Explore**: Check out the dashboard, budgets, savings, and insights pages

### Managing Your Finances

#### Add Income
1. Go to Dashboard or Income page
2. Click "Add Income" button
3. Fill in details: amount, category, description, date
4. Click "Add Income" - **appears instantly!**

#### Add Expenses
1. Go to Dashboard or Expenses page
2. Click "Add Expense" button
3. Fill in details: amount, category, description, date
4. Click "Add Expense" - **appears instantly!**

#### Create Budget
1. Navigate to "Budgets" page
2. Click "Create Budget"
3. Select category and set monthly limit
4. Track spending vs budget in real-time

#### Set Savings Goals
1. Navigate to "Savings" page
2. Click "New Goal"
3. Enter goal name, target amount, and target date
4. Add contributions to track progress

#### View Insights
1. Navigate to "Insights" page
2. View recurring expenses
3. Check safe-to-spend amount
4. Track income trends
5. Add custom events (birthdays, festivals)

#### View Reports
1. Navigate to "Reports" page
2. View 6-month financial trends
3. Analyze category breakdowns
4. Compare income vs expenses

## 🎯 Key Benefits

### ⚡ Instant Performance
- **No delays**: All operations complete in < 10ms
- **No network calls**: Everything stored in browser
- **Works offline**: Full functionality without internet

### 🔒 Privacy First
- **Your data stays local**: Nothing sent to servers
- **No sign-up required**: Use any email
- **Multi-user support**: Isolated data per user

### 💾 Simple & Reliable
- **No backend**: Pure frontend application
- **No database**: Browser localStorage
- **No dependencies**: No external services needed

## 📁 Project Structure

```
BachatBuddy/
├── next-app/               # Next.js application (main app)
│   ├── app/               # App router pages
│   │   ├── dashboard/    # Dashboard page
│   │   ├── income/       # Income management
│   │   ├── expenses/     # Expense management
│   │   ├── budget/       # Budget tracking
│   │   ├── savings/      # Savings goals
│   │   ├── insights/     # Financial insights
│   │   ├── reports/      # Analytics & reports
│   │   ├── profile/      # User profile
│   │   ├── login/        # Login page
│   │   └── signup/       # Signup page
│   ├── components/        # Reusable components
│   │   ├── Sidebar.tsx   # Navigation sidebar
│   │   ├── AICoach.tsx   # AI financial coach
│   │   └── ...
│   ├── lib/              # Core utilities
│   │   ├── context/      # React contexts
│   │   │   ├── AuthContext.tsx      # Authentication
│   │   │   ├── DataContext.tsx      # Data management
│   │   │   └── InsightsContext.tsx  # Insights
│   │   └── utils/        # Helper functions
│   │       └── ai-helpers.ts  # AI/insights logic
│   ├── .env.local        # Environment variables
│   ├── package.json      # Dependencies
│   └── tsconfig.json     # TypeScript config
├── QUICKSTART.md         # Quick start guide
├── SETUP.md              # Detailed setup guide
├── ALL_FIXED.md          # Error fixes documentation
└── README.md             # This file

```

## 🧪 Testing

### Manual Testing
1. **Sign up** with any email (e.g., `test@example.com`)
2. **Verify sample data** loads (5 transactions, 3 budgets, 2 savings)
3. **Add income**: Should appear instantly
4. **Add expense**: Should appear instantly
5. **Create budget**: Verify progress tracking
6. **Create savings goal**: Verify progress bar
7. **Check insights**: Verify calculations work
8. **Logout & login**: Verify data persists

### Multi-User Testing
1. Create first user account
2. Add some transactions
3. Logout
4. Create second user account
5. Verify second user has separate data
6. Login back to first user
7. Verify original data intact

## 🐛 Troubleshooting

### Issue: Port 3001 already in use
```bash
# Find process using port 3001
netstat -ano | findstr :3001

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3002
```

### Issue: Sample data not loading
```javascript
// Open browser console (F12) and run:
localStorage.clear()
// Then refresh and sign up again
```

### Issue: Transactions not appearing
- Check browser console for errors
- Verify you're logged in
- Try logging out and back in
- Clear localStorage and start fresh

## 📝 Data Storage

### LocalStorage Keys
- `user`: Currently logged-in user
- `users`: Array of all user accounts
- `transactions_${userId}`: User's transactions
- `budgets_${userId}`: User's budgets
- `savings_${userId}`: User's savings goals
- `customEvents_${userId}`: User's custom events
- `dismissedMilestones_${userId}`: Dismissed milestones
- `completedModules_${userId}`: Completed learning modules

### Storage Limits
- **Browser limit**: ~5-10MB per domain
- **Capacity**: Thousands of transactions
- **Persistence**: Data persists until browser cache cleared

## 🚀 Performance

- **Initial load**: < 1 second
- **Transaction add**: < 10ms
- **Page navigation**: Instant
- **Data calculations**: Real-time
- **No network latency**: Pure client-side

## 📄 License

This project is open source and available for personal use.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📞 Support

For issues or questions:
1. Check QUICKSTART.md for quick solutions
2. Check SETUP.md for detailed troubleshooting
3. Check ALL_FIXED.md for known error fixes

---

**Version**: 2.0.0 (localStorage Edition)  
**Last Updated**: 2024  
**Built with**: Next.js, React, TypeScript, Tailwind CSS

**🎉 Enjoy managing your finances with BachatBuddy!**
````
2. Select time period (3, 6, or 12 months)
3. View various charts and analytics
4. Export reports using "Export Report" button

## Features in Detail

### Categories

**Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Travel
- Other

**Income Categories:**
- Salary
- Freelance
- Business
- Investment
- Rental
- Gift
- Other

### Data Persistence

All data is stored in the browser's LocalStorage, including:
- User accounts
- Expenses
- Income
- Budgets
- Savings goals

**Note**: This is a demo application. In production, you would integrate with a backend API and database.

## Project Structure

```
BachatBuddy/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Layout.js
│   │   └── Layout.css
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── DataContext.js
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── Dashboard.js
│   │   ├── Expenses.js
│   │   ├── Income.js
│   │   ├── Budget.js
│   │   ├── Savings.js
│   │   ├── Reports.js
│   │   ├── Profile.js
│   │   └── [corresponding CSS files]
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

- Backend API integration
- Real database storage
- Email notifications
- Recurring transactions
- Bill reminders
- Multi-currency support
- Mobile app
- Data import/export (CSV, Excel)
- Receipt scanning
- AI-powered insights
- Collaborative budgets

## License

This project is open source and available under the MIT License.

## Support

For support, please open an issue in the repository or contact the development team.

---

**BachatBuddy** - AI-powered personal finance app for gig workers. Making financial management simple and effective! 🚀
