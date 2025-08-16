export default function FooterSection() {
  return (
    <footer className="footer-section bg-dark-solid text-white relative overflow-hidden">
      {/* Animated Geometric Lines */}
      <div className="animated-lines absolute inset-0">
        <div className="line-with-dots line-path-1">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-2">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-3">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-4">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-5">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-6">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-7">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-8">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
        <div className="line-with-dots line-path-9">
          <div className="line-segment"></div>
          <div className="dot start-dot"></div>
          <div className="dot end-dot"></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="py-16">
          <h2 className="footer-title text-white mb-6">Felix Chong</h2>
          <p className="footer-subtitle text-gray-300 mb-8 max-w-2xl mx-auto text-sm">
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