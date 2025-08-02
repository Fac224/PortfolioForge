export default function FooterSection() {
  return (
    <footer className="footer-section bg-dark-solid text-white relative overflow-hidden">
      {/* Animated Geometric Lines */}
      <div className="geometric-lines absolute inset-0">
        <svg className="geometric-svg" width="100%" height="100%">
          {/* L-Shape 1 */}
          <g className="shape-group shape-group-1">
            <path d="M 15% 70% L 25% 70% L 25% 50%" stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="none"/>
            <circle cx="15%" cy="70%" r="2" fill="rgba(255,255,255,0.2)"/>
            <circle cx="25%" cy="50%" r="1.5" fill="rgba(255,255,255,0.15)"/>
          </g>
          
          {/* Triangle 1 */}
          <g className="shape-group shape-group-2">
            <path d="M 75% 25% L 85% 40% L 70% 35% Z" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none"/>
            <circle cx="75%" cy="25%" r="1.5" fill="rgba(255,255,255,0.18)"/>
            <circle cx="85%" cy="40%" r="1" fill="rgba(255,255,255,0.12)"/>
            <circle cx="70%" cy="35%" r="1" fill="rgba(255,255,255,0.12)"/>
          </g>
          
          {/* L-Shape 2 */}
          <g className="shape-group shape-group-3">
            <path d="M 85% 65% L 85% 75% L 75% 75%" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none"/>
            <circle cx="85%" cy="65%" r="1.5" fill="rgba(255,255,255,0.15)"/>
            <circle cx="75%" cy="75%" r="2" fill="rgba(255,255,255,0.2)"/>
          </g>
          
          {/* Triangle 2 */}
          <g className="shape-group shape-group-4">
            <path d="M 20% 20% L 30% 15% L 25% 30% Z" stroke="rgba(255,255,255,0.09)" strokeWidth="1" fill="none"/>
            <circle cx="20%" cy="20%" r="1" fill="rgba(255,255,255,0.12)"/>
            <circle cx="30%" cy="15%" r="1.5" fill="rgba(255,255,255,0.16)"/>
            <circle cx="25%" cy="30%" r="1" fill="rgba(255,255,255,0.12)"/>
          </g>
          
          {/* L-Shape 3 */}
          <g className="shape-group shape-group-5">
            <path d="M 50% 80% L 60% 80% L 60% 65%" stroke="rgba(255,255,255,0.07)" strokeWidth="1" fill="none"/>
            <circle cx="50%" cy="80%" r="1" fill="rgba(255,255,255,0.1)"/>
            <circle cx="60%" cy="65%" r="1.5" fill="rgba(255,255,255,0.14)"/>
          </g>
          
          {/* Triangle 3 */}
          <g className="shape-group shape-group-6">
            <path d="M 5% 40% L 12% 45% L 8% 30% Z" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none"/>
            <circle cx="5%" cy="40%" r="1" fill="rgba(255,255,255,0.1)"/>
            <circle cx="12%" cy="45%" r="1" fill="rgba(255,255,255,0.1)"/>
            <circle cx="8%" cy="30%" r="1.5" fill="rgba(255,255,255,0.13)"/>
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