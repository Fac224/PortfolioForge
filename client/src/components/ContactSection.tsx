export default function ContactSection() {
  const contactMethods = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      description: 'felix.chong@pursuit.org',
      buttonText: 'Send Email',
      link: 'mailto:felix.chong@pursuit.org',
      delay: 0
    },
    {
      icon: 'fab fa-linkedin',
      title: 'LinkedIn',
      description: 'Connect with me professionally',
      buttonText: 'View Profile',
      link: 'https://www.linkedin.com/in/felix-chong-469b04362/',
      delay: 100
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Location',
      description: 'New York, NY, United States',
      buttonText: 'View on Google Map',
      link: 'https://www.google.com/maps/place/New+York,+NY,+USA/',
      delay: 200
    }
  ];

  return (
    <section className="section" id="contact">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="text-center">
            <div className="section-title">
              <h4 className="title-line text-uppercase mb-4 pb-4 text-2xl font-bold">Contact Me</h4>
              <p className="text-muted mx-auto mb-0 max-w-2xl">If you have any questions, feel free to contact me.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8 mt-12">
          {contactMethods.map((method, index) => (
            <div key={index} className="col-span-1 mt-4 pt-2">
              <div data-aos="fade-up" data-aos-duration="500" data-aos-delay={method.delay}>
                <div className="contact-item">
                  <div className="icon">
                    <i className={method.icon}></i>
                  </div>
                  <h6 className="font-semibold mb-3 text-lg">{method.title}</h6>
                  <p className="text-muted mb-0">{method.description}</p>
                  <a 
                    href={method.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-primary mt-3"
                  >
                    {method.buttonText}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="flex justify-center mt-16">
          <div className="w-full max-w-4xl">
            <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="300">
              <div className="contact-form bg-white p-8 rounded-lg shadow-lg">
                <form>
                  <div className="grid lg:grid-cols-2 gap-6 mb-6">
                    <div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-all duration-300"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-all duration-300"
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-all duration-300"
                      required
                    />
                  </div>
                  <div className="mb-6">
                    <textarea
                      name="message"
                      placeholder="Message"
                      rows="6"
                      className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-all duration-300 resize-vertical"
                      required
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn-primary px-8 py-3"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
