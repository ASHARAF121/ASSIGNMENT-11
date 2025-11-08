
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Users from "./pages/Users";
import UserDetail from "./pages/UserDetail";

function App() {
  return (
    <Router>
     
      <Navbar />
      
     
      <div className="container mx-auto p-6">
        <Routes>
       
          <Route path="/" element={<Home />} />
        
          <Route path="/about" element={<About />} />
          
        
          <Route path="/users" element={<Users />} />
          
         
          <Route path="/users/:id" element={<UserDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

