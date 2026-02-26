import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getallEvents } from '../service/api';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await getallEvents(id);
      setEvent(response.data);
      setError(null);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('Event does not exist');
      } else {
        setError('Erreur lors du chargement de l\'événement');
      }
      console.error('Error fetching event:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Chargement de l'événement...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">{error}</div>
        <Link to="/events" className="btn btn-back">
          Retour à la liste
        </Link>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="error-container">
        <div className="error">Event does not exist</div>
        <Link to="/events" className="btn btn-back">
          Retour à la liste
        </Link>
      </div>
    );
  }

  return (
    <div className="event-details-container">
      <h2>Détails de l'Événement</h2>
      <div className="event-details-card">
        {event.image && (
          <div className="event-details-image">
            <img src={event.image} alt={event.title} />
          </div>
        )}
        <h3>{event.title}</h3>
        <div className="event-info">
          <p><strong>ID:</strong> {event.id}</p>
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Lieu:</strong> {event.location}</p>
          <p><strong>Description:</strong> {event.description}</p>
        </div>
        <Link to="/events" className="btn btn-back">
          Retour à la liste
        </Link>
      </div>
    </div>
  );
};

export default EventDetails;
