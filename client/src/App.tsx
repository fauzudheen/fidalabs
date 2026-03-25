

import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import Text from './Text';
import Image from './Image';
import Video from './Video';
import Audio from './Audio';
import Setting from './Setting';
import Sidebar from './Sidebar';
import { UserCircle, Bell } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="navbar">
        <div className="logo">Fidalabs</div>
        <input type="text" placeholder="Search..." className="search-bar" />
        <div className="buttons">
          <button className="icon-btn">
            <UserCircle size={24} color="#6366f1" />
          </button>
          <button className="icon-btn">
            <Bell size={24} color="#6366f1" />
          </button>
          <button className="upgrade-btn">Upgrade Plan</button>
        </div>
      </div>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/text" element={<Text />} />
            <Route path="/image" element={<Image />} />
            <Route path="/video" element={<Video />} />
            <Route path="/audio" element={<Audio />} />
            <Route path="/settings" element={<Setting />} />
            <Route path="/" element={<Dashboard />} /> 
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
