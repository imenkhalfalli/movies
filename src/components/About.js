import React from 'react';

function About() {
  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif',
      lineHeight: '1.6'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ 
          color: '#2c3e50', 
          fontSize: '3rem', 
          marginBottom: '20px' 
        }}>
          À Propos de Nous
        </h1>
        <p style={{ 
          color: '#7f8c8d', 
          fontSize: '1.2rem',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Votre partenaire de confiance pour des solutions innovantes
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '50px',
        alignItems: 'center',
        marginBottom: '50px'
      }}>
        <div>
          <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>Notre Histoire</h2>
          <p style={{ color: '#555', marginBottom: '15px' }}>
            Fondée en 2020, notre entreprise s'est donnée pour mission de fournir 
            des solutions innovantes adaptées aux besoins du marché en constante évolution.
            Nous croyons que la qualité et l'innovation sont les clés du succès.
          </p>
          <p style={{ color: '#555' }}>
            Notre équipe est composée d'experts dans divers domaines travaillant 
            ensemble pour réaliser une vision commune : offrir les meilleurs services 
            à nos clients précieux.
          </p>
        </div>
        
        <div style={{
          background: '#f8f9fa',
          padding: '40px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '20px' }}>Notre Vision</h3>
          <p style={{ color: '#555', fontStyle: 'italic' }}>
            "Devenir l'entreprise leader dans notre domaine à l'échelle internationale"
          </p>
        </div>
      </div>

      <div style={{
        background: '#2c3e50',
        color: 'white',
        padding: '40px',
        borderRadius: '10px',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '30px' }}>Nos Valeurs</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '30px'
        }}>
          <div>
            <h3 style={{ color: '#3498db' }}>Qualité</h3>
            <p>Nous nous engageons à respecter les normes de qualité les plus élevées</p>
          </div>
          <div>
            <h3 style={{ color: '#3498db' }}>Transparence</h3>
            <p>Nous travaillons en toute transparence avec nos clients et partenaires</p>
          </div>
          <div>
            <h3 style={{ color: '#3498db' }}>Innovation</h3>
            <p>Nous développons constamment des solutions innovantes pour l'avenir</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;