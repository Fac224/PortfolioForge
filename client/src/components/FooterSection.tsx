export default function FooterSection() {
  return (
    <footer className="footer-section bg-dark-solid text-white relative overflow-hidden">
      {/* Animated Geometric Lines */}
      <div className="geometric-lines absolute inset-0">
        <svg className="geometric-svg" width="100%" height="100%">
          {/* L-Shape 1 - Top Left */}
          <g className="shape-group shape-group-1">
            <path d="M 15,25 L 25,25 L 25,40" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none"/>
            <circle cx="15" cy="25" r="2" fill="rgba(255,255,255,0.4)"/>
            <circle cx="25" cy="40" r="1.5" fill="rgba(255,255,255,0.3)"/>
          </g>
          
          {/* Triangle 1 - Top Right */}
          <g className="shape-group shape-group-2">
            <path d="M 75,15 L 85,30 L 70,25 Z" stroke="rgba(255,255,255,0.25)" strokeWidth="2" fill="none"/>
            <circle cx="75" cy="15" r="1.5" fill="rgba(255,255,255,0.35)"/>
            <circle cx="85" cy="30" r="1" fill="rgba(255,255,255,0.25)"/>
            <circle cx="70" cy="25" r="1" fill="rgba(255,255,255,0.25)"/>
          </g>
          
          {/* L-Shape 2 - Bottom Right */}
          <g className="shape-group shape-group-3">
            <path d="M 85,75 L 85,85 L 75,85" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none"/>
            <circle cx="85" cy="75" r="1.5" fill="rgba(255,255,255,0.3)"/>
            <circle cx="75" cy="85" r="2" fill="rgba(255,255,255,0.4)"/>
          </g>
          
          {/* Triangle 2 - Bottom Left */}
          <g className="shape-group shape-group-4">
            <path d="M 15,85 L 25,80 L 20,95 Z" stroke="rgba(255,255,255,0.22)" strokeWidth="2" fill="none"/>
            <circle cx="15" cy="85" r="1" fill="rgba(255,255,255,0.25)"/>
            <circle cx="25" cy="80" r="1.5" fill="rgba(255,255,255,0.32)"/>
            <circle cx="20" cy="95" r="1" fill="rgba(255,255,255,0.25)"/>
          </g>
          
          {/* L-Shape 3 - Center */}
          <g className="shape-group shape-group-5">
            <path d="M 45,50 L 55,50 L 55,35" stroke="rgba(255,255,255,0.18)" strokeWidth="2" fill="none"/>
            <circle cx="45" cy="50" r="1" fill="rgba(255,255,255,0.2)"/>
            <circle cx="55" cy="35" r="1.5" fill="rgba(255,255,255,0.28)"/>
          </g>
          
          {/* Triangle 3 - Left Center */}
          <g className="shape-group shape-group-6">
            <path d="M 5,55 L 12,60 L 8,45 Z" stroke="rgba(255,255,255,0.15)" strokeWidth="2" fill="none"/>
            <circle cx="5" cy="55" r="1" fill="rgba(255,255,255,0.2)"/>
            <circle cx="12" cy="60" r="1" fill="rgba(255,255,255,0.2)"/>
            <circle cx="8" cy="45" r="1.5" fill="rgba(255,255,255,0.26)"/>
          </g>
          
          {/* Additional shapes for fuller coverage */}
          
          {/* L-Shape 4 - Mid Left */}
          <g className="shape-group shape-group-7">
            <path d="M 30,60 L 40,60 L 40,75" stroke="rgba(255,255,255,0.16)" strokeWidth="2" fill="none"/>
            <circle cx="30" cy="60" r="1.5" fill="rgba(255,255,255,0.22)"/>
            <circle cx="40" cy="75" r="1" fill="rgba(255,255,255,0.18)"/>
          </g>
          
          {/* Triangle 4 - Mid Right */}
          <g className="shape-group shape-group-8">
            <path d="M 90,50 L 95,65 L 85,60 Z" stroke="rgba(255,255,255,0.14)" strokeWidth="2" fill="none"/>
            <circle cx="90" cy="50" r="1" fill="rgba(255,255,255,0.2)"/>
            <circle cx="95" cy="65" r="1" fill="rgba(255,255,255,0.16)"/>
            <circle cx="85" cy="60" r="1.5" fill="rgba(255,255,255,0.24)"/>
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
            This website is built with React, TypeScript, Tailwind CSS, Vite, Express.js, Drizzle ORM, SVG Animations and many more.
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