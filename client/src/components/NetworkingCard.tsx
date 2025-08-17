import React, { useState } from 'react';
import { Github, Linkedin, Mail, Phone, Globe, Code, Briefcase } from 'lucide-react';

const NetworkingCard: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      <h2 className="text-3xl font-bold text-center mb-4">Digital Networking Card</h2>
      
      <div className="perspective-1000">
        <div 
          className={`relative w-96 h-56 transform-style-preserve-3d transition-transform duration-700 cursor-pointer ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          onClick={handleFlip}
          data-testid="networking-card"
        >
          {/* Front Side */}
          <div className="absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-2xl bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border border-purple-500/30">
            <div className="p-6 h-full flex flex-col justify-between text-white">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-white">Felix Chong</h3>
                  <p className="text-purple-300 text-sm font-medium mt-1">Full-Stack Software Developer</p>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                  <Code className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 my-4">
                <span className="px-3 py-1 bg-purple-600/40 rounded-full text-xs font-medium">React</span>
                <span className="px-3 py-1 bg-purple-600/40 rounded-full text-xs font-medium">TypeScript</span>
                <span className="px-3 py-1 bg-purple-600/40 rounded-full text-xs font-medium">Node.js</span>
                <span className="px-3 py-1 bg-purple-600/40 rounded-full text-xs font-medium">AI/ML</span>
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-purple-300" />
                  <span className="text-sm">felixchong.dev@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-purple-300" />
                  <span className="text-sm">felixchong.dev</span>
                </div>
              </div>

              {/* Bottom decoration */}
              <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10">
                <div className="w-full h-full bg-gradient-to-tl from-purple-400 to-transparent rounded-tl-full"></div>
              </div>
            </div>
          </div>

          {/* Back Side */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-xl shadow-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-black border border-purple-500/30">
            <div className="p-6 h-full flex flex-col justify-between text-white">
              {/* Header */}
              <div className="text-center">
                <Briefcase className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <h4 className="text-lg font-bold">Recent Projects</h4>
              </div>

              {/* Projects */}
              <div className="space-y-3 flex-grow">
                <div className="border-l-2 border-purple-500 pl-4">
                  <h5 className="font-semibold text-sm text-purple-300">SafeStream AI</h5>
                  <p className="text-xs text-gray-300">YouTube Content Safety Analyzer</p>
                </div>
                <div className="border-l-2 border-purple-500 pl-4">
                  <h5 className="font-semibold text-sm text-purple-300">FundsRUs</h5>
                  <p className="text-xs text-gray-300">Investment Portfolio Platform</p>
                </div>
                <div className="border-l-2 border-purple-500 pl-4">
                  <h5 className="font-semibold text-sm text-purple-300">EyeView Dashboard</h5>
                  <p className="text-xs text-gray-300">Data Analytics Interface</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-4 mt-4">
                <a 
                  href="https://github.com/Fac224" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-purple-600/40 rounded-full flex items-center justify-center hover:bg-purple-600/60 transition-colors"
                  data-testid="github-link"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-purple-600/40 rounded-full flex items-center justify-center hover:bg-purple-600/60 transition-colors"
                  data-testid="linkedin-link"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:felixchong.dev@gmail.com" 
                  className="w-10 h-10 bg-purple-600/40 rounded-full flex items-center justify-center hover:bg-purple-600/60 transition-colors"
                  data-testid="email-link"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>

              {/* QR Code placeholder */}
              <div className="absolute bottom-4 right-4">
                <div className="w-12 h-12 bg-white rounded border-2 border-purple-500 flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-700 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-600 text-center mt-4">
        Click the card to flip it and see more details
      </p>
    </div>
  );
};

export default NetworkingCard;