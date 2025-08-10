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
                Hi, I'm Felix Chong! I'm a passionate technologist and product strategist with a proven track record of transforming complex business challenges into innovative digital solutions. With over 5 years of experience spanning full-stack development, product management, and strategic consulting, I specialize in building scalable applications that deliver exceptional user experiences.
                <br /><br />
                My professional journey includes leading cross-functional teams in developing enterprise-grade applications, implementing AI-powered solutions for Fortune 500 companies, and managing product roadmaps that have driven significant business growth. I've successfully delivered projects ranging from real-time data processing systems to comprehensive business management platforms, consistently focusing on solutions that create measurable impact.
                <br /><br />
                Currently, I'm expanding my expertise through Pursuit's AI-Native program, where I'm refining advanced AI development techniques and collaborating with industry leaders on cutting-edge solutions. My approach combines technical depth with strategic thinking—I believe in building with care, clarity, and responsibility, always aiming to translate complex business requirements into elegant technical solutions that drive real value.
              </p>
              <div className="mt-4 space-y-4">
                <a href="https://calendly.com/your-calendar" className="btn-primary" target="_blank" rel="noopener noreferrer">Book time with me</a>
                <div>
                  <a href="https://www.linkedin.com/in/felix-chong-469b04362/" className="btn-primary" target="_blank" rel="noopener noreferrer">View LinkedIn</a>
                </div>
                <div>
                  <a href="https://screenshot-2025-08-01-at-8-09-02-pm.tiiny.site" className="btn-primary" target="_blank" rel="noopener noreferrer">View Resume</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
