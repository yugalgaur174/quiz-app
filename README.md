# Quiz Application

A modern, responsive quiz application built with React, TypeScript, and Vite. This application fetches questions from the Open Trivia Database API and provides a complete quiz experience with timer functionality, question navigation, detailed results, and comprehensive user safety features.

## 🚀 Features

### Core Functionality
- **Email Registration**: Users must provide an email address to start the quiz
- **15 Questions**: Exactly 15 questions fetched from the Open Trivia Database API
- **30-minute Timer**: Countdown timer with visual indicators for low time
- **Auto-submit**: Quiz automatically submits when timer reaches zero
- **Direct Navigation**: Jump to any question directly
- **Question Overview**: Visual panel showing visited and answered questions
- **Results Page**: Detailed comparison of user answers vs correct answers

### Safety & User Experience Features
- **Page Reload Warning**: Browser warning when attempting to leave during an active quiz
- **Submit Anytime**: Dedicated submit button available on every question
- **Confirmation Dialog**: Shows quiz status before submission with:
  - Number of answered questions
  - Number of visited but unanswered questions  
  - Number of unvisited questions
  - Warning for incomplete questions
- **Natural Layout**: Responsive design that adapts naturally to content

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Subtle transitions and hover effects
- **Visual Feedback**: Clear indicators for question status and user progress
- **Accessibility**: Proper form labels, keyboard navigation, and screen reader support

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **React Hooks**: Modern React patterns with custom hooks
- **API Integration**: Fetches questions from https://opentdb.com/api.php?amount=15
- **State Management**: Comprehensive quiz state management
- **Error Handling**: Graceful error handling for API failures
- **HTML Decoding**: Proper handling of HTML entities in questions and answers
- **Browser Safety**: Prevents accidental data loss with page reload warnings

## 🛠️ Tech Stack

- **Frontend**: React 19.2.0 with TypeScript
- **Build Tool**: Vite 7.2.4
- **Styling**: Pure CSS with modern features (Grid, Flexbox, CSS Variables)
- **API**: Open Trivia Database (https://opentdb.com/)
- **Development**: ESLint for code quality

## 📦 Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quiz-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎯 Usage

1. **Start Quiz**: Enter your email address on the welcome page
2. **Answer Questions**: Select answers for each of the 15 questions
3. **Navigate**: Use the question overview panel or navigation buttons
4. **Monitor Time**: Keep track of remaining time with the countdown timer
5. **Submit Anytime**: Use the submit button in the sidebar to finish early
6. **Confirmation**: Review your progress before final submission
7. **Complete**: Finish the quiz manually or let it auto-submit when time expires
8. **Review Results**: See detailed results with correct answers comparison

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── StartPage.tsx    # Email registration page
│   ├── Timer.tsx        # Countdown timer component
│   ├── QuestionOverview.tsx  # Question navigation panel
│   ├── QuestionDisplay.tsx   # Individual question display
│   ├── ResultsPage.tsx  # Results and comparison page
│   ├── SubmitQuizSection.tsx # Submit button section
│   └── ConfirmationDialog.tsx # Submission confirmation dialog
├── hooks/
│   └── useQuiz.ts       # Custom hook for quiz logic
├── types/
│   └── quiz.ts          # TypeScript type definitions
├── App.tsx              # Main application component
├── App.css              # Application styles
├── main.tsx             # Application entry point
└── index.css            # Global styles
```

## 🎨 Design Approach

### Visual Design
- **Modern Gradient Background**: Eye-catching purple gradient
- **Card-based Layout**: Clean, organized content sections
- **Color-coded Status**: Intuitive color system for question states
- **Natural Responsive Layout**: Adapts organically to different screen sizes

### User Experience
- **Progressive Disclosure**: Information revealed as needed
- **Clear Visual Hierarchy**: Important elements stand out
- **Consistent Interactions**: Predictable button and navigation behavior
- **Immediate Feedback**: Real-time updates for user actions
- **Safety First**: Multiple confirmations prevent accidental data loss

### Performance
- **Efficient Rendering**: Optimized React components
- **Minimal Bundle Size**: Only necessary dependencies
- **Fast Loading**: Vite's optimized build process
- **Smooth Animations**: CSS transitions for better UX

## 🔧 Technical Decisions

### State Management
- **Custom Hook Pattern**: Centralized quiz logic in `useQuiz` hook
- **Immutable Updates**: Proper state updates following React best practices
- **Type Safety**: Full TypeScript coverage for all state operations

### API Integration
- **Error Handling**: Graceful fallbacks for API failures
- **Data Transformation**: Proper handling of HTML entities and answer shuffling
- **Loading States**: User feedback during data fetching

### Safety Features
- **Browser Events**: beforeunload event handling for page reload warnings
- **Confirmation Dialogs**: Modal dialogs with detailed quiz status
- **State Validation**: Comprehensive checks before quiz submission

### Styling Approach
- **Pure CSS**: No external CSS frameworks for better performance
- **CSS Custom Properties**: Maintainable color and spacing system
- **Natural Layout**: Content-driven responsive design
- **Accessibility**: WCAG compliant color contrasts and interactions

## 🚀 Deployment

The application is ready for deployment on various platforms:

### Vercel
```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Deploy the dist/ folder to GitHub Pages
```

## 🧪 Assumptions Made

1. **Internet Connection**: Users have a stable internet connection for API calls
2. **Modern Browsers**: Target browsers support ES6+ features and beforeunload events
3. **JavaScript Enabled**: Application requires JavaScript to function
4. **API Availability**: Open Trivia Database API is accessible and reliable
5. **Screen Sizes**: Optimized for screens 320px and wider
6. **Single Session**: Quiz is designed for single-session completion
7. **User Intent**: Users understand the consequences of leaving during a quiz

## 🎯 Challenges Faced & Solutions

### 1. HTML Entity Decoding
**Challenge**: API returns questions with HTML entities (e.g., `&quot;`, `&#039;`)
**Solution**: Created a `decodeHtml` utility function using DOM API

### 2. Answer Randomization
**Challenge**: Correct answer position was predictable
**Solution**: Implemented Fisher-Yates shuffle algorithm for answer options

### 3. Timer Management
**Challenge**: Accurate countdown with auto-submit functionality
**Solution**: Used `setInterval` with proper cleanup and state management

### 4. Page Reload Safety
**Challenge**: Users accidentally losing progress by refreshing or closing
**Solution**: Implemented beforeunload event handler with proper cleanup

### 5. Submission Confirmation
**Challenge**: Users submitting incomplete quizzes accidentally
**Solution**: Created comprehensive confirmation dialog showing quiz status

### 6. Natural Layout Design
**Challenge**: Forcing layouts can break on different screen sizes
**Solution**: Used content-driven responsive design with natural flow

### 7. State Persistence
**Challenge**: Maintaining quiz state across component re-renders
**Solution**: Comprehensive state management with proper React patterns

### 8. Type Safety
**Challenge**: API response typing and state management
**Solution**: Detailed TypeScript interfaces and proper type guards

## 🔮 Future Enhancements

- **Local Storage**: Save progress for session recovery
- **Categories**: Filter questions by specific categories
- **Difficulty Selection**: Choose question difficulty levels
- **Score History**: Track performance over multiple attempts
- **Social Sharing**: Share results on social media
- **Offline Mode**: Cache questions for offline usage
- **Enhanced Accessibility**: Improved screen reader support
- **Internationalization**: Multi-language support
- **Progress Analytics**: Detailed timing and interaction analytics

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React, TypeScript, and Vite