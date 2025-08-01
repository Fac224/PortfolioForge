import { useEffect, useState } from 'react';

export default function AboutSection() {
  const [displayText, setDisplayText] = useState('');
  const roles = ['Full-Stack Developer', 'Product Manager', 'Problem Solver', 'Technical Leader'];
  const [currentRole, setCurrentRole] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeRole = () => {
      const role = roles[currentRole];
      
      if (isDeleting) {
        setDisplayText(role.substring(0, currentChar - 1));
        setCurrentChar(prev => prev - 1);
      } else {
        setDisplayText(role.substring(0, currentChar + 1));
        setCurrentChar(prev => prev + 1);
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && currentChar === role.length) {
        typeSpeed = 2000;
        setIsDeleting(true);
      } else if (isDeleting && currentChar === 0) {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
        typeSpeed = 500;
      }

      setTimeout(typeRole, typeSpeed);
    };

    const timer = setTimeout(typeRole, 1000);
    return () => clearTimeout(timer);
  }, [currentRole, currentChar, isDeleting, roles]);

  return (
    <section className="section pb-3" id="about">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 md:grid-cols-1 gap-8 items-center">
          <div className="lg:col-span-5 md:col-span-12">
            <div className="about-hero">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&w=500&h=600&fit=crop&crop=face" 
                className="img-fluid mx-auto d-block" 
                alt="Professional work photo"
              />
            </div>
          </div>

          <div className="lg:col-span-7 md:col-span-12 mt-4 pt-2 mt-sm-0 pt-sm-0">
            <div className="section-title mb-0 lg:ml-5 md:ml-3">
              <h3 className="text-primary mb-3">Felix Chong</h3>
              <h6 className="designation mb-3">
                I am a 
                <span className="element"> {displayText}</span>
              </h6>
              <p className="text-muted justify-text">
                Hi, I'm Felix Chong! I'm a passionate AI builder with extensive experience at the intersection of ethical innovation and real-world impact. I specialize in developing human-centered tools that translate cutting-edge AI into meaningful, trustworthy experiences.
                <br /><br />
                I started my career with Pursuit's AI-Native program, having deepened that mission—refining my technical fluency, growing through community, and collaborating on bold solutions to tough social challenges. My expertise includes AI-powered development, real-time data processing, strategic product planning, and scalable architecture while maintaining an exceptional user experience. I believe in building with care, clarity, and responsibility, aiming to translate business requirements into technical solutions that create real value.
              </p>
              <div className="mt-4 space-y-4">
                <a href="https://calendly.com/your-calendar" className="btn-primary" target="_blank" rel="noopener noreferrer">Book time with me</a>
                <div>
                  <a href="https://www.linkedin.com/in/yourprofile/" className="btn-primary" target="_blank" rel="noopener noreferrer">View LinkedIn</a>
                </div>
                <div>
                  <a href="#resume" className="btn-primary">View Resume</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
