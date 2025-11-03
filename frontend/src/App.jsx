// src/App.jsx
const { Routes, Route, Link } = await import("react-router-dom");
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import CreateIssue from "./pages/CreateIssue";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create" element={<CreateIssue />} />
      </Routes>
    </div>
  );
};

export default App;
