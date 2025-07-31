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
              <h3 className="text-primary mb-3">Your Name</h3>
              <h6 className="designation mb-3">
                I am a 
                <span className="element"> {displayText}</span>
              </h6>
              <p className="text-muted justify-text">
                Hi, I'm [Your Name]! I'm a passionate technologist with [X] years of experience spanning Software Development, Product Management, and Technical Leadership. My journey has been shaped by a deep passion for solving complex problems and building innovative solutions.
                <br /><br />
                I started my career as a software developer and have grown into leadership roles, managing cross-functional teams and delivering products that drive meaningful business results. My expertise includes full-stack development, system architecture, agile methodologies, and strategic product planning. Most importantly, I specialize in translating business requirements into technical solutions that create real value.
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
