import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NavigationBar from './Component/NavigationBar';
import Events from './Component/Events';
import EventDetails from './Component/EventDetails';
import AddEvent from './Component/AddEvent';
import './App.css';

function App() {
  return (
    <div className="App">
      <NavigationBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/events" replace />} />
          <Route path="/events" element={<Events />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/add-event" element={<AddEvent />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
