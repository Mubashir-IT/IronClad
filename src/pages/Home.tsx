import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { siteImages } from '../constants/siteImages';

function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-body text-secondary bg-white">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="h-screen flex items-center relative text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={siteImages.hero} alt="Construction Site" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(rgba(2, 48, 71, 0.8), rgba(2, 48, 71, 0.6))' }}></div>
        </div>
        <div className="container z-10 relative max-w-[800px]">
          <h1 className="text-5xl md:text-[4rem] mb-5 fade-in-up leading-tight">Building Visions into <span className="text-primary">Concrete Reality</span></h1>
          <p className="text-xl mb-10 max-w-[600px] fade-in-up delay-1">From commercial skyscrapers to luxury residences, we deliver precision engineering and uncompromising quality.</p>
          <div className="flex gap-5 flex-wrap fade-in-up delay-2">
            <a href="#services" className="btn btn-primary">Our Projects</a>
            <a href="#contact" className="btn btn-outline">Get a Quote</a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-secondary py-12 -mt-12 relative z-20">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          <div>
            <h3 className="text-5xl font-heading font-extrabold mb-1">25+</h3>
            <p className="font-bold uppercase text-sm">Years Experience</p>
          </div>
          <div>
            <h3 className="text-5xl font-heading font-extrabold mb-1">450+</h3>
            <p className="font-bold uppercase text-sm">Projects Completed</p>
          </div>
          <div>
            <h3 className="text-5xl font-heading font-extrabold mb-1">100%</h3>
            <p className="font-bold uppercase text-sm">Safety Record</p>
          </div>
          <div>
            <h3 className="text-5xl font-heading font-extrabold mb-1">80+</h3>
            <p className="font-bold uppercase text-sm">Expert Engineers</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <div className="relative reveal-left">
            <img src={siteImages.about} alt="Project Manager" className="rounded shadow-[20px_20px_0px_rgba(2,48,71,0.1)] w-full" />
            <div className="absolute -bottom-5 -right-5 bg-primary text-secondary p-5 text-center border-[5px] border-white">
              <span className="block text-xs uppercase font-bold">Est.</span>
              <strong className="block text-3xl leading-none font-heading font-extrabold">2001</strong>
            </div>
          </div>
          <div className="reveal-right">
            <h4 className="sub-heading">WHO WE ARE</h4>
            <h2 className="text-4xl text-secondary mb-5">Engineering Excellence for a Modern World</h2>
            <p className="mb-8">At Ironclad, we don't just pour concrete; we build the foundations of communities. Our team of certified engineers and project managers brings decades of experience to every job site.</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-2.5 font-semibold">
                <span className="w-6 h-6 rounded-full bg-secondary text-primary flex items-center justify-center text-xs"><i className="fa-solid fa-check"></i></span>
                LEED Certified Sustainable Building
              </li>
              <li className="flex items-center gap-2.5 font-semibold">
                <span className="w-6 h-6 rounded-full bg-secondary text-primary flex items-center justify-center text-xs"><i className="fa-solid fa-check"></i></span>
                Advanced BIM Modeling Technology
              </li>
              <li className="flex items-center gap-2.5 font-semibold">
                <span className="w-6 h-6 rounded-full bg-secondary text-primary flex items-center justify-center text-xs"><i className="fa-solid fa-check"></i></span>
                On-Time & On-Budget Delivery
              </li>
            </ul>
            <a href="#contact" className="btn btn-dark">Meet The Team</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-light">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-up">
            <h4 className="sub-heading">WHAT WE DO</h4>
            <h2 className="text-4xl text-secondary mb-4">Our Core Services</h2>
            <p>Comprehensive construction solutions tailored to your specific needs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300 reveal-up">
              <div className="relative h-64">
                <img src={siteImages.serviceCommercial} alt="Commercial Construction" className="w-full h-full object-cover" />
                <div className="absolute -bottom-6 right-6 w-12 h-12 bg-primary text-secondary flex items-center justify-center rounded text-xl shadow-md">
                  <i className="fa-solid fa-building"></i>
                </div>
              </div>
              <div className="p-8 pt-10">
                <h3 className="text-2xl mb-3">Commercial</h3>
                <p className="mb-6 text-gray-600">High-rise office buildings, retail centers, and mixed-use developments built for longevity.</p>
                <a href="#" className="font-heading font-bold text-secondary hover:text-primary transition-colors flex items-center gap-2">Learn More <i className="fa-solid fa-arrow-right"></i></a>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300 reveal-up delay-1">
              <div className="relative h-64">
                <img src={siteImages.serviceResidential} alt="Residential Construction" className="w-full h-full object-cover" />
                <div className="absolute -bottom-6 right-6 w-12 h-12 bg-primary text-secondary flex items-center justify-center rounded text-xl shadow-md">
                  <i className="fa-solid fa-house"></i>
                </div>
              </div>
              <div className="p-8 pt-10">
                <h3 className="text-2xl mb-3">Residential</h3>
                <p className="mb-6 text-gray-600">Custom luxury homes and multi-unit housing complexes designed with elegance and functionality.</p>
                <a href="#" className="font-heading font-bold text-secondary hover:text-primary transition-colors flex items-center gap-2">Learn More <i className="fa-solid fa-arrow-right"></i></a>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300 reveal-up delay-2">
              <div className="relative h-64">
                <img src={siteImages.serviceIndustrial} alt="Industrial Construction" className="w-full h-full object-cover" />
                <div className="absolute -bottom-6 right-6 w-12 h-12 bg-primary text-secondary flex items-center justify-center rounded text-xl shadow-md">
                  <i className="fa-solid fa-industry"></i>
                </div>
              </div>
              <div className="p-8 pt-10">
                <h3 className="text-2xl mb-3">Industrial</h3>
                <p className="mb-6 text-gray-600">Warehouses, factories, and logistics centers optimized for workflow and heavy machinery.</p>
                <a href="#" className="font-heading font-bold text-secondary hover:text-primary transition-colors flex items-center gap-2">Learn More <i className="fa-solid fa-arrow-right"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="section-padding">
        <div className="container">
          <div className="bg-secondary rounded-lg shadow-xl overflow-hidden flex flex-col md:flex-row reveal-up">
            <div className="p-10 md:w-1/2 flex flex-col justify-center text-white">
              <h4 className="sub-heading">JOIN THE TEAM</h4>
              <h2 className="text-4xl text-white mb-5">Build Your Career With Us</h2>
              <p className="mb-8">We are always looking for skilled tradespeople, engineers, and project managers who share our passion for quality. We offer competitive benefits and safety-first culture.</p>
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="bg-white/10 px-4 py-2 rounded-full font-semibold text-sm flex items-center gap-2"><i className="fa-solid fa-hard-hat text-primary"></i> Site Managers</span>
                <span className="bg-white/10 px-4 py-2 rounded-full font-semibold text-sm flex items-center gap-2"><i className="fa-solid fa-pen-ruler text-primary"></i> Civil Engineers</span>
                <span className="bg-white/10 px-4 py-2 rounded-full font-semibold text-sm flex items-center gap-2"><i className="fa-solid fa-bolt text-primary"></i> Electricians</span>
              </div>
              <div>
                <a href="#contact" className="btn btn-primary">View Openings</a>
              </div>
            </div>
            <div className="md:w-1/2 h-80 md:h-auto">
              <img src={siteImages.careers} alt="Construction Team" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-secondary text-white">
        <div className="container grid md:grid-cols-2 gap-16">
          <div className="reveal-left">
            <h4 className="sub-heading text-primary">GET IN TOUCH</h4>
            <h2 className="text-4xl text-white mb-5">Let's Discuss Your Project</h2>
            <p className="text-textGray mb-10">Ready to start building? Contact us for a consultation or quote. Our team is ready to assist you.</p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5 mt-10">
                <i className="fa-solid fa-location-dot text-primary text-2xl mt-1.5"></i>
                <div>
                  <h5 className="text-xl mb-1 text-white">Headquarters</h5>
                  <p className="text-textGray">1200 Steel Avenue, Metropolis, NY 10012</p>
                </div>
              </div>
              <div className="flex items-start gap-5 mt-10">
                <i className="fa-solid fa-phone text-primary text-2xl mt-1.5"></i>
                <div>
                  <h5 className="text-xl mb-1 text-white">Phone</h5>
                  <p className="text-textGray">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-5 mt-10">
                <i className="fa-solid fa-envelope text-primary text-2xl mt-1.5"></i>
                <div>
                  <h5 className="text-xl mb-1 text-white">Email</h5>
                  <p className="text-textGray">info@ironcladconstruct.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded text-secondary reveal-right">
            <h3 className="text-2xl mb-6">Send a Message</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <input type="text" placeholder="First Name" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-secondary" />
                <input type="text" placeholder="Last Name" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-secondary" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-secondary" />
              <select className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-primary bg-white text-secondary">
                <option value="">Select Service</option>
                <option value="commercial">Commercial Construction</option>
                <option value="residential">Residential Construction</option>
                <option value="industrial">Industrial Construction</option>
                <option value="other">Other Inquiry</option>
              </select>
              <textarea placeholder="Project Details" rows={4} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-secondary"></textarea>
              <button type="submit" className="btn btn-primary w-full">Submit Request</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
