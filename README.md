# git init

A lightweight and elegant user filtering application built with React and Redux. Search and filter users in real-time with a beautiful gradient interface.

![UserFlow Screenshot](./screenshot.png)

## ✨ Features

- 🔍 **Real-time Search** - Instant filtering as you type
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- ⚡ **Redux State Management** - Predictable state container
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🎯 **Case-Insensitive Search** - Find users regardless of letter case
- 💅 **CSS Modules** - Scoped and maintainable styles
- ⚙️ **Vite** - Lightning-fast build tool

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/userflow.git

# Navigate to project directory
cd userflow

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
userflow/
├── public/
├── src/
│   ├── components/
│   │   ├── filter/
│   │   │   ├── index.jsx
│   │   │   └── styles.module.css
│   │   ├── userItem/
│   │   │   ├── index.jsx
│   │   │   └── styles.module.css
│   │   └── userList/
│   │       ├── index.jsx
│   │       └── styles.module.css
│   ├── redux/
│   │   ├── actions.js       # Redux action creators
│   │   ├── reducer.js       # Root reducer
│   │   └── store.js         # Redux store configuration
│   ├── App.jsx              # Main application component
│   ├── App.css              # Global app styles
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global CSS reset
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 How It Works

1. **Type** in the search field to filter users
2. **Results update** instantly as you type
3. **Clear** the input to see all users again
4. **No matches?** A friendly message appears

### Example Usage

```
Search: "john"
Results: John Doe, Alex Johnson

Search: "emily"
Results: Emily Davis

Search: "xyz"
Results: "No users found"
```

## 👥 Default Users

The application comes pre-loaded with sample users:

- John Doe
- Jane Smith
- Alex Johnson
- Emily Davis
- Michael Brown

## 🛠️ Technologies

| Technology      | Purpose                   |
| --------------- | ------------------------- |
| **React 18**    | UI library                |
| **Redux**       | State management          |
| **React-Redux** | React bindings for Redux  |
| **Vite**        | Build tool and dev server |
| **CSS Modules** | Scoped styling            |

## 📝 Redux Architecture

### State Shape

```javascript
{
  users: [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
    // ...
  ],
  filter: ""
}
```

### Actions

- `SET_FILTER` - Updates the search filter

### Components

- **Filter** - Search input connected to Redux
- **UserList** - Displays filtered users
- **UserItem** - Individual user card

## 🎨 Customization

### Change User List

Edit `src/redux/reducer.js`:

```javascript
const initialState = {
  users: [
    { id: 1, name: "Your Name" },
    { id: 2, name: "Another User" },
    // Add more users...
  ],
  filter: "",
};
```

### Modify Styles

Each component has its own CSS module:

- `src/components/filter/styles.module.css`
- `src/components/userItem/styles.module.css`
- `src/components/userList/styles.module.css`
- `src/App.css`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
