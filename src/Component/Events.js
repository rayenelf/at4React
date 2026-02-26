import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getallEvents, deleteEvent } from '../service/api';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await getallEvents();
      setEvents(response.data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des événements');
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      try {
        await deleteEvent(id);
        setEvents(events.filter(event => event.id !== id));
      } catch (err) {
        setError('Erreur lors de la suppression de l\'événement');
        console.error('Error deleting event:', err);
      }
    }
  };

  if (loading) {
    return <div className="loading">Chargement des événements...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="events-container">
      <h2>Liste des Événements</h2>
      {events.length === 0 ? (
        <p>Aucun événement disponible.</p>
      ) : (
        <div className="events-list">
          {events.map(event => (
            <div key={event.id} className="event-card">
              {event.image && (
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                </div>
              )}
              <h3>{event.title}</h3>
              <p><strong>Date:</strong> {event.date}</p>
              <p><strong>Lieu:</strong> {event.location}</p>
              <p>{event.description}</p>
              <div className="event-actions">
                <Link to={`/event/${event.id}`} className="btn btn-details">
                  Voir détails
                </Link>
                <button 
                  onClick={() => handleDelete(event.id)} 
                  className="btn btn-delete"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Events;
