export default function SkillsSection() {
  const skills = [
    { icon: 'fas fa-code', title: 'Developing', delay: 10 },
    { icon: 'fas fa-dumbbell', title: 'Fitness', delay: 100 },
    { icon: 'fas fa-music', title: 'Music', delay: 200 },
    { icon: 'fas fa-futbol', title: 'Football', delay: 300 },
    { icon: 'fas fa-apple-alt', title: 'Nutrition', delay: 400 },
    { icon: 'fas fa-chess', title: 'Chess', delay: 500 },
    { icon: 'fas fa-gamepad', title: 'Video Games', delay: 600 },
    { icon: 'fas fa-plane', title: 'Travelling', delay: 700 },
  ];

  return (
    <div className="container mx-auto px-4 mt-100 mt-60" id="expertise">
      <div className="flex justify-center">
        <div className="text-center">
          <div className="section-title">
            <h4 className="title-line text-uppercase mb-4 pb-4 text-2xl font-bold">Hobbies & Interests</h4>
            <p className="text-muted mx-auto mb-0 max-w-2xl">My hobbies vary a lot depending on the season. Overall, I love creating and working on new projects, travelling, fitness and more.</p>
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
