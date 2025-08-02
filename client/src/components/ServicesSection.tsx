export default function ServicesSection() {
  const services = [
    {
      icon: 'fas fa-laptop-code',
      title: 'Full-Stack Development',
      description: 'End-to-end web application development using modern technologies and best practices.',
      delay: 0
    },
    {
      icon: 'fas fa-rocket',
      title: 'Product Management',
      description: 'Strategic product planning, roadmap development, and cross-functional team leadership.',
      delay: 100
    },
    {
      icon: 'fas fa-cogs',
      title: 'System Architecture',
      description: 'Scalable system design, microservices architecture, and cloud infrastructure planning.',
      delay: 200
    }
  ];

  return (
    <section className="section bg-light mt-20" id="services">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="text-center">
            <div className="section-title">
              <h4 className="title-line text-uppercase mb-4 pb-4 text-2xl font-bold">What Do I Offer?</h4>
              <p className="text-muted mx-auto mb-0 max-w-2xl">I have experience across the project life cycle, from troubleshooting through iterations to crafting focused solutions for real-world challenges.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8 mt-12">
          {services.map((service, index) => (
            <div key={index} className="col-span-1 mt-4 pt-2">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-delay={service.delay}>
                <div className="contact-item">
                  <div className="icon">
                    <i className={service.icon}></i>
                  </div>
                  <h6 className="font-semibold mb-3 text-lg">{service.title}</h6>
                  <p className="text-muted">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
