export default function ResumeSection() {
  return (
    <section className="section bg-light" id="resume">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="text-center">
            <div className="section-title">
              <h4 className="title-line text-uppercase mb-4 pb-4 text-2xl font-bold">My Work</h4>
              <p className="text-muted mx-auto mb-0 max-w-2xl">I enjoy working on a variety of projects that emotionally connect. I know what's needed to make online products intuitive and visually engaging.</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <div className="lg:w-1/2 md:w-2/3 w-full">
            <div data-aos="fade-up" data-aos-duration="500">
              <div className="contact-item">
                <div className="icon">
                  <i className="fas fa-file-pdf"></i>
                </div>
                <h6 className="font-semibold mb-3 text-lg">Professional Resume</h6>
                <p className="text-muted mb-0">Download my latest resume in PDF format</p>
                <a href="#" className="btn-primary mt-3">Download Resume</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
