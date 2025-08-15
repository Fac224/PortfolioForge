export default function HeroSection() {
  return (
    <section 
      className="bg-home d-table w-full" 
      style={{
        backgroundImage: "url('/images/empire-state-sunset.avif')"
      }} 
      id="home"
    >
      <div className="bg-overlay"></div>
      
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-center">
            <div className="title-heading">
              <div data-aos="fade" data-aos-delay="100" data-aos-duration="1500">
                <img 
                  src="/images/felix-profile.png" 
                  className="img-fluid rounded-circle mx-auto" 
                  alt="Felix Chong Professional Photo"
                />
              </div>
              <div data-aos="fade-up" data-aos-duration="1100" data-aos-delay="700">
                <h1 className="heading text-white mt-3">Felix Chong</h1>
              </div>
              <div data-aos="fade-up" data-aos-duration="2500" data-aos-delay="700">
                <h6 className="sub-title text-white">
                  <span className="font-italic font-weight-bold">"Turning ideas into impactful solutions"</span>
                </h6>
              </div>
              <div data-aos="fade" data-aos-duration="1600" data-aos-delay="1600">
                <div className="mt-4">
                  <a href="#contact" className="btn-primary rounded mr-2 mb-2">Contact me</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <a href="#about" className="mouse-icon mouse-icon-white rounded-pill bg-transparent">
        <span className="wheel position-relative d-block"></span>
      </a>
    </section>
  );
}
