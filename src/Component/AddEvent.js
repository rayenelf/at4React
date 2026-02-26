import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addEvent } from '../service/api';

const AddEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    description: '',
    image: ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.date || !formData.location) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await addEvent(formData);
      navigate('/events');
    } catch (err) {
      setError('Erreur lors de l\'ajout de l\'événement');
      console.error('Error adding event:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-event-container">
      <h2>Ajouter un Événement</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit} className="event-form">
        <div className="form-group">
          <label htmlFor="title">Titre *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Entrez le titre de l'événement"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="location">Lieu *</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Entrez le lieu de l'événement"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Entrez la description de l'événement"
            rows="4"
          />
        </div>
        <div className="form-group">
          <label htmlFor="image">Image (URL)</label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Entrez l'URL de l'image"
          />
          {formData.image && (
            <div className="image-preview">
              <img src={formData.image} alt="Aperçu" />
            </div>
          )}
        </div>
        <button type="submit" className="btn btn-add" disabled={loading}>
          {loading ? 'Ajout en cours...' : 'Add Event'}
        </button>
      </form>
    </div>
  );
};

export default AddEvent;
