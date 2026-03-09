import Filter from "./components/filter/index.jsx";
import UserList from "./components/userList";
import "./App.css";

function App() {
  return (
    <div className="appContainer">
      <h1 className="title">React Props Value Tracker</h1>
      <h2 className="subtitle">User Filter Application</h2>
      <Filter />
      <UserList />
    </div>
  );
}

export default App;
