// Using the actual project images from public directory
const firstNeedsImage = "/images/first-needs-project.png";
const easyParkImage = "/images/easypark-project.png";
const eyeViewImage = "/images/eyeview-project.png";
const fundsRusImage = "/images/fundsrus-project.png";
const safeStreamImage = "/images/safestream-project.png";
const chimeBotImage = "/images/chimebot-project.png";

export default function ResumeSection() {
  return (
    <section className="section bg-light" id="resume">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="text-center">
            <div className="section-title">
              <h4 className="title-line text-uppercase mb-4 pb-4 text-2xl font-bold">My Work</h4>
              <p className="text-muted mx-auto mb-0 max-w-2xl">I enjoy working on projects that emotionally connect. I know what's needed to make online products intuitive and visually engaging.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-6 md:grid-cols-2 sm:grid-cols-1 gap-6 mt-12">
          <div className="col-span-1 mt-4 pt-2">
            <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="0">
              <div className="contact-item">
                <div className="project-image mb-4">
                  <img 
                    src={fundsRusImage} 
                    alt="FundsRUS Climate Tech Investor Database" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h6 className="font-semibold mb-3 text-lg">FundsRUS</h6>
                <p className="text-muted mb-4">A comprehensive climate tech investor database platform that tracks funding rounds, investors, and trends in climate technology startups. Features advanced filtering, company search, and investor overview with real-time data.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Climate Tech</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Database</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Analytics</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Real-time Data</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 mt-4 pt-2">
            <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="100">
              <div className="contact-item">
                <div className="project-image mb-4">
                  <img 
                    src={easyParkImage} 
                    alt="EasyPark Platform" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h6 className="font-semibold mb-3 text-lg">EasyPark</h6>
                <p className="text-muted mb-4">A convenient parking solution platform that allows users to find and rent parking spaces by the hour. Includes both driver and space owner functionalities with seamless booking experience.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">React</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Payment Integration</span>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Geolocation</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 mt-4 pt-2">
            <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="200">
              <div className="contact-item">
                <div className="project-image mb-4">
                  <img 
                    src={eyeViewImage} 
                    alt="III Eye View Inventory System" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h6 className="font-semibold mb-3 text-lg">III Eye View</h6>
                <p className="text-muted mb-4">An intelligent inventory monitoring platform with real-time unified tracking, voice-controlled operations, and AI-powered reorder automation designed for luxury art collections and high-value assets.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Real-time</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Voice Control</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">AI Automation</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 mt-4 pt-2">
            <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="300">
              <div className="contact-item">
                <div className="project-image mb-4">
                  <img 
                    src={firstNeedsImage} 
                    alt="First Needs and Support Dashboard" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h6 className="font-semibold mb-3 text-lg">First Needs & Support</h6>
                <p className="text-muted mb-4">A comprehensive student support dashboard system designed to help identify and assist students with special needs on school bus routes. Features AI-powered verification and real-time monitoring.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">React</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Node.js</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">AI Integration</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 mt-4 pt-2">
            <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="400">
              <div className="contact-item">
                <div className="project-image mb-4">
                  <img 
                    src={safeStreamImage} 
                    alt="SafeStream AI YouTube Video Safety Analyzer" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h6 className="font-semibold mb-3 text-lg">SafeStream AI</h6>
                <p className="text-muted mb-4">A YouTube video safety analyzer that evaluates content for age appropriateness, emotional tone, educational value, and red flags. Helps parents ensure their children consume safe and appropriate video content.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">AI Safety</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Content Analysis</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Parental Control</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">YouTube API</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 mt-4 pt-2">
            <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="500">
              <div className="contact-item">
                <div className="project-image mb-4">
                  <img 
                    src={chimeBotImage} 
                    alt="ChimeBot Sentiment Analysis Dashboard" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h6 className="font-semibold mb-3 text-lg">ChimeBot</h6>
                <p className="text-muted mb-4">An intelligent sentiment analysis dashboard that provides real-time customer feedback monitoring for the Pursuit Fellowship program. Features automated sentiment tracking, issue identification, voice-of-customer insights, operational impact metrics, and predictive forecasting to enhance program effectiveness and student satisfaction.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Sentiment Analysis</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Real-time Monitoring</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Predictive Analytics</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Dashboard</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
