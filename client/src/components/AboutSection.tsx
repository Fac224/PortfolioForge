import { useEffect, useState } from 'react';

export default function AboutSection() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = ['Full-Stack Developer', 'Product Manager', 'Problem Solver'];

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const type = () => {
      const currentRole = roles[roleIndex];
      
      if (!isDeleting) {
        // Typing
        if (charIndex < currentRole.length) {
          setDisplayText(currentRole.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
          timeout = setTimeout(type, 75);
        } else {
          // Finished typing, wait then start deleting
          timeout = setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        // Deleting
        if (charIndex > 0) {
          setDisplayText(currentRole.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
          timeout = setTimeout(type, 30);
        } else {
          // Finished deleting, move to next role
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
          timeout = setTimeout(type, 300);
        }
      }
    };

    timeout = setTimeout(type, 75);
    return () => clearTimeout(timeout);
  }, [roleIndex, charIndex, isDeleting]);

  return (
    <section className="section pb-3" id="about">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 md:grid-cols-1 gap-8 items-center">
          <div className="lg:col-span-5 md:col-span-12">
            <div className="about-hero flex justify-center">
              <img 
                src="/images/felix-profile.png" 
                className="w-80 h-80 object-cover rounded-2xl border-8 border-gray-200 shadow-lg" 
                alt="Professional work photo"
              />
            </div>
          </div>

          <div className="lg:col-span-7 md:col-span-12 mt-4 pt-2 mt-sm-0 pt-sm-0">
            <div className="section-title mb-0 lg:ml-5 md:ml-3">
              <h3 className="text-primary mb-3">Felix Chong</h3>
              <h6 className="designation mb-3 text-sm">
                I am a 
                <span className="element"> {displayText}</span>
              </h6>
              <p className="text-muted justify-text text-sm">
                Hi, I'm Felix Chong! I'm a passionate AI builder with extensive experience at the intersection of ethical innovation and real-world impact. I specialize in developing human-centered tools that translate cutting-edge AI into meaningful, trustworthy experiences.
                <br /><br />
                I started my career with Pursuit's AI-Native program, having deepened that mission—refining my technical fluency, growing through community, and collaborating on bold solutions to tough social challenges. My expertise includes AI-powered development, real-time data processing, strategic product planning, and scalable architecture while maintaining an exceptional user experience. I believe in building with care, clarity, and responsibility, aiming to translate business requirements into technical solutions that create real value.
              </p>
              <div className="mt-4 space-y-4">
                <a href="https://calendly.com/your-calendar" className="btn-primary" target="_blank" rel="noopener noreferrer">Book time with me</a>
                <div>
                  <a href="https://www.linkedin.com/in/felix-chong-469b04362/" className="btn-primary" target="_blank" rel="noopener noreferrer">View LinkedIn</a>
                </div>
                <div>
                  <a href="https://www.dropbox.com/scl/fi/9yiilb9jmzmg53dusnzys/Felix_Chong_Resume_1.pdf?rlkey=avj8gz4rk94asnad3ia04jchb&st=x2uj4kgq&dl=0" className="btn-primary" target="_blank" rel="noopener noreferrer">View Resume</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
