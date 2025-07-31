export default function SkillsSection() {
  const skills = [
    { icon: 'fas fa-code', title: 'Development', delay: 10 },
    { icon: 'fas fa-chart-line', title: 'Analytics', delay: 100 },
    { icon: 'fas fa-lightbulb', title: 'Innovation', delay: 200 },
    { icon: 'fas fa-users', title: 'Leadership', delay: 300 },
    { icon: 'fas fa-cogs', title: 'Architecture', delay: 400 },
    { icon: 'fas fa-rocket', title: 'Strategy', delay: 500 },
    { icon: 'fas fa-database', title: 'Data Science', delay: 600 },
    { icon: 'fas fa-mobile-alt', title: 'Mobile Dev', delay: 700 },
  ];

  return (
    <div className="container mx-auto px-4 mt-100 mt-60" id="expertise">
      <div className="flex justify-center">
        <div className="text-center">
          <div className="section-title">
            <h4 className="title-line text-uppercase mb-4 pb-4 text-2xl font-bold">Skills & Interests</h4>
            <p className="text-muted mx-auto mb-0 max-w-2xl">My technical skills and interests span across various domains of technology and innovation.</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-6 mt-12">
        {skills.map((skill, index) => (
          <div key={index} className="col-span-1 mt-4 pt-2">
            <div data-aos="zoom-in" data-aos-duration="500" data-aos-delay={skill.delay}>
              <div className="interests-desc position-relative">
                <div className="hobbies d-flex align-items-center">
                  <div className="text-center rounded-pill mr-4">
                    <i className={`${skill.icon} icon`}></i>
                  </div>
                  <div className="content">
                    <h6 className="font-medium mb-0">{skill.title}</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
