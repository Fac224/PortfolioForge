export default function FooterSection() {
  return (
    <footer className="section bg-dark text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="py-12">
          <h4 className="text-white mb-4 text-2xl font-bold">Felix Chong</h4>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Thanks for visiting my website. Drop me a note if you want to reach me!
          </p>
          <p className="text-gray-400 mb-8 text-sm">
            This website is built with React, TypeScript, Tailwind CSS, Vite, Express.js, Drizzle ORM and many more.
          </p>
          
          {/* LinkedIn Icon */}
          <div className="mb-8">
            <a 
              href="https://www.linkedin.com/in/felix-chong-469b04362/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors duration-300"
            >
              <i className="fab fa-linkedin-in text-white text-lg"></i>
            </a>
          </div>
          
          {/* Copyright */}
          <div className="border-t border-gray-600 pt-6">
            <p className="text-gray-400 text-sm">
              © Felix Chong, 2025
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}