import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      className="bg-home d-table w-full" 
      style={{
        backgroundImage: "url('/images/empire-state-sunset.avif')"
      }} 
      id="home"
    >
      <div className="bg-overlay"></div>
      
      {/* Top navigation bar with name and buttons */}
      <div className={`fixed left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'top-0 bg-white border-b-2 border-white' : 'top-4'}`}>
        <div className="container mx-auto px-6 py-2">
          <div className="flex items-center justify-between">
            {/* Felix Chong name */}
            <h2 className={`font-bold text-xl transition-colors duration-300 ${isScrolled ? 'text-black' : 'text-white'}`}>Felix Chong</h2>
            
            {/* Navigation buttons */}
            <div className="flex space-x-6">
              <a className={`nav-link hover:text-yellow-400 transition-colors text-sm ${isScrolled ? 'text-black' : 'text-white'}`} href="#home">HOME</a>
              <a className={`nav-link hover:text-yellow-400 transition-colors text-sm ${isScrolled ? 'text-black' : 'text-white'}`} href="#services">SERVICES</a>
              <a className={`nav-link hover:text-yellow-400 transition-colors text-sm ${isScrolled ? 'text-black' : 'text-white'}`} href="#resume">EXPERTISE</a>
              <a className={`nav-link hover:text-yellow-400 transition-colors text-sm ${isScrolled ? 'text-black' : 'text-white'}`} href="#contact">CONTACT</a>
              <a className={`hover:text-yellow-400 transition-colors text-sm ${isScrolled ? 'text-black' : 'text-white'}`} href="https://www.dropbox.com/scl/fi/9yiilb9jmzmg53dusnzys/Felix_Chong_Resume_1.pdf?rlkey=avj8gz4rk94asnad3ia04jchb&st=x2uj4kgq&dl=0" target="_blank" rel="noopener noreferrer">RESUME</a>
            </div>
            
            {/* Social buttons */}
            <div className="flex space-x-3">
              <a href="https://www.linkedin.com/in/felix-chong-469b04362/" target="_blank" rel="noopener noreferrer" className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${isScrolled ? 'bg-black border-2 border-white hover:bg-gray-800' : 'bg-white bg-opacity-20 hover:bg-opacity-30'}`}>
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://github.com/Fac224" target="_blank" rel="noopener noreferrer" className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${isScrolled ? 'bg-black border-2 border-white hover:bg-gray-800' : 'bg-white bg-opacity-20 hover:bg-opacity-30'}`}>
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-center">
            <div className="title-heading">
              <div data-aos="fade" data-aos-delay="100" data-aos-duration="1500">
                <img 
                  src="/images/felix-profile.png" 
                  className="img-fluid rounded-circle mx-auto border-4 border-white" 
                  alt="Felix Chong Professional Photo"
                />
              </div>
              <div data-aos="fade-up" data-aos-duration="1100" data-aos-delay="700">
                <h1 className="heading text-white mt-3">Felix Chong</h1>
              </div>
              <div data-aos="fade-up" data-aos-duration="2500" data-aos-delay="700">
                <h6 className="sub-title text-white">
                  <span className="font-italic font-weight-bold">"Turning ideas into impactful solutions"</span>
                </h6>
              </div>
              <div data-aos="fade" data-aos-duration="1600" data-aos-delay="1600">
                <div className="mt-4">
                  <a href="#contact" className="btn-primary rounded mr-2 mb-2">Contact me</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <a href="#about" className="mouse-icon mouse-icon-white rounded-pill bg-transparent">
        <span className="wheel position-relative d-block"></span>
      </a>
    </section>
  );
}
