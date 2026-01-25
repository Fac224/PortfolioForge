import { useState, useEffect } from 'react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar-custom fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'sticky' : ''}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <a className="navbar-brand" href="#home">
            <img 
              src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-4.0.3&w=200&h=50&fit=crop" 
              alt="Felix Chong Logo" 
              className="img-fluid"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-8">
              <li><a className="nav-link active" href="#home">Home</a></li>
              <li><a className="nav-link" href="#services">Services</a></li>
              <li><a className="nav-link" href="#expertise">Expertise</a></li>
              <li><a className="nav-link" href="#contact">Contact</a></li>
              <li><a className="nav-link" href="https://www.dropbox.com/scl/fi/9yiilb9jmzmg53dusnzys/Felix_Chong_Resume_1.pdf?rlkey=avj8gz4rk94asnad3ia04jchb&st=x2uj4kgq&dl=0" target="_blank" rel="noopener noreferrer">Resume</a></li>
            </ul>

            <ul className="social-icon">
              <li>
                <a href="https://www.linkedin.com/in/yourprofile/" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin"></i>
                </a>
              </li>
              <li>
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i>
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden">
            <span className="navbar-toggler-icon">☰</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
