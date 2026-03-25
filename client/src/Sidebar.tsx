import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/text">Text</Link></li>
        <li><Link to="/image">Image</Link></li>
        <li><Link to="/video">Video</Link></li>
        <li><Link to="/audio">Audio</Link></li>
        <li><Link to="/settings">Setting</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;