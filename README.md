# ✨ React Todo Master - Modern Todo App

A beautiful, responsive todo application built with React and Tailwind CSS. Features glassmorphism design, local storage persistence, and smooth animations.

## 🌟 Features

- **🎨 Modern UI**: Glassmorphism design with gradient backgrounds
- **📱 Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- **💾 Local Storage**: Todos persist between browser sessions
- **📊 Progress Tracking**: Visual progress bar and statistics
- **⚡ Smooth Animations**: Hover effects and transitions throughout
- **⌨️ Keyboard Shortcuts**: Enter to save, Escape to cancel editing
- **🎯 Interactive Elements**: Hover states and visual feedback
- **📈 Real-time Stats**: Track total, completed, and pending tasks

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks and context
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management for todos
- **Local Storage** - Data persistence
- **Vite** - Fast build tool and dev server

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Kevil-Gandhi/react-todo-master.git
cd react-todo-master
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 How to Use

### Adding Todos
1. Type your task in the input field
2. Click "Add Task" or press Enter
3. Your todo appears in the list below

### Managing Todos
- **Complete**: Click the circle checkbox to mark as done
- **Edit**: Click the edit icon to modify the text
- **Delete**: Click the trash icon to remove the todo
- **Keyboard**: Use Enter to save, Escape to cancel when editing

### Progress Tracking
- View total, completed, and pending tasks in the stats cards
- Watch the progress bar fill as you complete tasks
- See completion percentage in real-time

## 🎨 Design Features

- **Glassmorphism Effects**: Backdrop blur with transparent backgrounds
- **Gradient Backgrounds**: Beautiful color transitions
- **Responsive Grid**: Adapts to all screen sizes
- **Interactive Animations**: Hover effects and smooth transitions
- **Modern Typography**: Clean, readable fonts
- **Professional Color Scheme**: Carefully chosen color palette

## 🔧 Project Structure

```
src/
├── components/
│   ├── TodoForm.jsx     # Add new todos
│   ├── TodoItem.jsx     # Individual todo item
│   └── index.js         # Component exports
├── contexts/
│   ├── TodoContext.js   # Todo context and provider
│   └── index.js         # Context exports
├── App.jsx              # Main app component
└── main.jsx            # App entry point
```

## 💾 Data Persistence

The app uses browser localStorage to save your todos:
- **Automatic saving**: Todos are saved as you add/edit/delete them
- **Persistent storage**: Data survives browser restarts
- **Error handling**: Graceful handling of corrupted data
- **Cross-session**: Access your todos from any tab

## 📱 Responsive Design

- **Mobile**: Stacked layout with touch-friendly buttons
- **Tablet**: Optimized spacing and button sizes
- **Desktop**: Full-width layout with hover effects
- **Breakpoints**: Smooth transitions between screen sizes

## ⌨️ Keyboard Shortcuts

- **Enter**: Save todo when editing
- **Escape**: Cancel editing and revert changes
- **Tab**: Navigate between interactive elements

## 🎯 Context API Usage

The app demonstrates modern React patterns:

```jsx
// Context setup
const TodoContext = createContext({
  todos: [],
  addTodo: () => {},
  updateTodo: () => {},
  deleteTodo: () => {},
  toggleComplete: () => {}
});

// Custom hook
const useTodo = () => useContext(TodoContext);

// Provider usage
<TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
  <App />
</TodoProvider>
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨💻 Author

**Kevil Gandhi**
- GitHub: [@Kevil-Gandhi](https://github.com/Kevil-Gandhi)

---

⭐ Star this repo if you found it helpful!