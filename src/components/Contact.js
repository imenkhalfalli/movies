
import React, { useState } from 'react';

function Contact() {
   const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message envoyé !');
    // Ici vous pouvez ajouter l'envoi vers un backend
  };
  return (
   <div className="contact-container">
      <div className="contact-header">
        <h1>Contactez-Nous</h1>
        <p>Nous répondons sous 24 heures</p>
      </div>

      <div className="contact-content">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom Complet</label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Envoyer le Message
          </button>
        </form>

        <div className="contact-info">
          <h3>Nos Coordonnées</h3>
          <div className="info-item">
            <span></span>
            <p>movie@entreprise.com</p>
          </div>
          <div className="info-item">
            <span></span>
            <p>+21253456789</p>
          </div>
          <div className="info-item">
            <span></span>
            <p>Tunisia, Gabés</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact;