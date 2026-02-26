import React from 'react';
import { Link } from 'react-router-dom';

const NavigationBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Event Manager</Link>
      </div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link to="/events" className="nav-link">Événements</Link>
        </li>
        <li className="nav-item">
          <Link to="/add-event" className="nav-link btn-add-nav">Add new Event</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavigationBar;
