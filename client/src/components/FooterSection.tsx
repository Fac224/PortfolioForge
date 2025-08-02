export default function FooterSection() {
  return (
    <footer className="footer-section bg-dark-solid text-white relative overflow-hidden">
      {/* Animated Geometric Lines */}
      <div className="geometric-lines absolute inset-0">
        <svg className="geometric-svg" width="100%" height="100%">
          <g className="line-group line-group-1">
            <line x1="20%" y1="80%" x2="40%" y2="20%" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            <circle cx="20%" cy="80%" r="3" fill="rgba(255,255,255,0.2)"/>
            <circle cx="40%" cy="20%" r="2" fill="rgba(255,255,255,0.15)"/>
          </g>
          <g className="line-group line-group-2">
            <line x1="70%" y1="15%" x2="85%" y2="75%" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
            <circle cx="70%" cy="15%" r="2" fill="rgba(255,255,255,0.15)"/>
            <circle cx="85%" cy="75%" r="3" fill="rgba(255,255,255,0.2)"/>
          </g>
          <g className="line-group line-group-3">
            <line x1="10%" y1="30%" x2="30%" y2="60%" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
            <circle cx="10%" cy="30%" r="2" fill="rgba(255,255,255,0.1)"/>
            <circle cx="30%" cy="60%" r="2" fill="rgba(255,255,255,0.1)"/>
          </g>
          <g className="line-group line-group-4">
            <line x1="60%" y1="70%" x2="90%" y2="30%" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            <circle cx="60%" cy="70%" r="2" fill="rgba(255,255,255,0.15)"/>
            <circle cx="90%" cy="30%" r="3" fill="rgba(255,255,255,0.2)"/>
          </g>
          <g className="line-group line-group-5">
            <line x1="5%" y1="60%" x2="25%" y2="10%" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
            <circle cx="5%" cy="60%" r="1.5" fill="rgba(255,255,255,0.1)"/>
            <circle cx="25%" cy="10%" r="2" fill="rgba(255,255,255,0.12)"/>
          </g>
        </svg>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="py-16">
          <h2 className="footer-title text-white mb-6">Felix Chong</h2>
          <p className="footer-subtitle text-gray-300 mb-8 max-w-2xl mx-auto">
            Thanks for visiting my website. Drop me a note if you want to reach me!
          </p>
          <p className="footer-tech text-gray-400 mb-10">
            This website is built with React, TypeScript, Tailwind CSS, Vite, Express.js, Drizzle ORM and many more.
          </p>
          
          {/* LinkedIn Icon */}
          <div className="mb-12">
            <a 
              href="https://www.linkedin.com/in/felix-chong-469b04362/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-linkedin-icon"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
          
          {/* Copyright */}
          <div className="footer-copyright">
            <p className="text-gray-400">
              © Felix Chong, 2025
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}