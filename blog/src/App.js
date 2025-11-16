import Home from "./pages/home/Home";
import Single from "./pages/single/Single";
import Write from "./pages/write/Write";
import Settings from "./pages/settings/Settings";
import Login from "./pages/login/Login";
import TopBar from "./components/topbar/TopBar";
import Register from "./pages/register/Register";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/about/About";

function App() {
  return (
    <Router>
      
      <Routes >
        <Route exact path="/" element={<Home />}></Route>

        <Route  path="/login" element={<Login />}></Route>
        
        <Route  path="/register" element={<Register />}></Route>

        <Route  path="/settings/:userId" element={<Settings />}></Route>

        <Route  path="/about" element={<About />}></Route>

        <Route  path="/write" element={<Write />}></Route>
        
        <Route  path="/posts/:postId" element={<Single />}></Route>
      </Routes>
      
    </Router>
  );
}

export default App;
