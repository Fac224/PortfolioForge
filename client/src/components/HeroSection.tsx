export default function HeroSection() {
  return (
    <section 
      className="bg-home d-table w-full" 
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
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
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=300&h=300&fit=crop&crop=face" 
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
