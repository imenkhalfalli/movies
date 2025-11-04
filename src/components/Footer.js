import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
      color: 'white',
      padding: '60px 20px 30px',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        
        {/* Contenu Principal */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
          gap: '40px',
          marginBottom: '40px'
        }}>
          
          {/* Colonne Logo et Description */}
          <div>
            <div style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: '#3498db',
              marginBottom: '20px'
            }}>
              MonEntreprise
            </div>
            <p style={{
              lineHeight: '1.6',
              color: '#ecf0f1',
              marginBottom: '20px',
              fontSize: '0.95rem'
            }}>
              Votre partenaire de confiance pour des solutions digitales innovantes 
              et sur mesure. Nous transformons vos idées en réalité.
            </p>
            <div style={{
              display: 'flex',
              gap: '15px'
            }}>
              {[
                { name: 'Facebook', icon: <FaFacebook color="#1877F2"/> },
                { name: 'Twitter', icon:  <FaTwitter color="#1DA1F2" />  },
                { name: 'Instagram', icon: <FaInstagram color="#E1306C" />  },
                { name: 'LinkedIn', icon: <FaLinkedin color="#0077B5" /> }
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  style={{
                    display: 'inline-block',
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#34495e',
                    borderRadius: '50%',
                    textAlign: 'center',
                    lineHeight: '40px',
                    fontSize: '1.2rem',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = '#3498db';
                    e.target.style.transform = 'translateY(-3px)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = '#34495e';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Liens Utiles */}
          <div>
            <h4 style={{
              color: '#3498db',
              marginBottom: '25px',
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Liens Utiles
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0
            }}>
              {[
                'Accueil', 'À Propos', 'Services', 'Portfolio', 
                'Équipe', 'Témoignages', 'Blog', 'Carrières'
              ].map((link) => (
                <li key={link} style={{ marginBottom: '12px' }}>
                  <a
                    href="#"
                    style={{
                      color: '#ecf0f1',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: 'color 0.3s ease',
                      display: 'block'
                    }}
                    onMouseOver={(e) => e.target.style.color = '#3498db'}
                    onMouseOut={(e) => e.target.style.color = '#ecf0f1'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              color: '#3498db',
              marginBottom: '25px',
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Nos Services
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0
            }}>
              {[
                'Développement Web',
                'Applications Mobiles',
                'E-commerce',
                'SEO & Marketing',
                'Design UI/UX',
                'Consultation IT',
                'Maintenance',
                'Formation'
              ].map((service) => (
                <li key={service} style={{ marginBottom: '12px' }}>
                  <a
                    href="#"
                    style={{
                      color: '#ecf0f1',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: 'color 0.3s ease',
                      display: 'block'
                    }}
                    onMouseOver={(e) => e.target.style.color = '#3498db'}
                    onMouseOut={(e) => e.target.style.color = '#ecf0f1'}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              color: '#3498db',
              marginBottom: '25px',
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Contactez-nous
            </h4>
            <div style={{ color: '#ecf0f1', fontSize: '0.9rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                marginBottom: '15px' 
              }}>
                <span style={{ marginRight: '10px', fontSize: '1.1rem' }}></span>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Email</div>
                  <div>contact@entreprise.com</div>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                marginBottom: '15px' 
              }}>
                <span style={{ marginRight: '10px', fontSize: '1.1rem' }}></span>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Téléphone</div>
                  <div>+212 5 XX XX XX XX</div>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                marginBottom: '15px' 
              }}>
                <span style={{ marginRight: '10px', fontSize: '1.1rem' }}></span>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Adresse</div>
                  <div>123 Avenue Mohammed V<br/>Casablanca, Maroc</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Bas du Footer */}
        <div style={{
          borderTop: '1px solid #46627f',
          paddingTop: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div style={{ color: '#bdc3c7', fontSize: '0.9rem' }}>
            <p>&copy; 2024 MonEntreprise. Tous droits réservés.</p>
          </div>
          
          <div style={{
            display: 'flex',
            gap: '30px',
            fontSize: '0.9rem'
          }}>
            <a href="/privacy" style={{ color: '#bdc3c7', textDecoration: 'none' }}>
              Confidentialité
            </a>
            <a href="/terms" style={{ color: '#bdc3c7', textDecoration: 'none' }}>
              Conditions
            </a>
            <a href="/cookies" style={{ color: '#bdc3c7', textDecoration: 'none' }}>
              Cookies
            </a>
            <a href="/sitemap" style={{ color: '#bdc3c7', textDecoration: 'none' }}>
              Plan du site
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;