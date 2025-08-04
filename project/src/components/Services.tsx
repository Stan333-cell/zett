import React from 'react';
import { Car, Sparkles, Shield, Wrench, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'Exterior Detailing',
      description: 'Complete exterior wash, clay bar treatment, polishing, and protective wax application for a showroom finish.',
      features: ['Hand wash & dry', 'Clay bar treatment', 'Paint polishing', 'Protective wax'],
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Sparkles,
      title: 'Interior Detailing',
      description: 'Deep cleaning and conditioning of all interior surfaces, including leather, fabric, and plastic components.',
      features: ['Vacuum & steam clean', 'Leather conditioning', 'Dashboard treatment', 'Odor elimination'],
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Shield,
      title: 'Ceramic Coating',
      description: 'Advanced nano-ceramic protection that bonds to your paint, providing long-lasting shine and protection.',
      features: ['9H hardness protection', '2-5 year warranty', 'Hydrophobic properties', 'UV protection'],
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Wrench,
      title: 'Paint Correction',
      description: 'Professional paint correction to remove swirl marks, scratches, and imperfections for a flawless finish.',
      features: ['Swirl mark removal', 'Scratch elimination', 'Paint restoration', 'Multi-stage polishing'],
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-yellow-400">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From basic maintenance to complete transformations, we offer comprehensive detailing services tailored to your vehicle's needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-yellow-500/50 transition-all duration-500 hover:transform hover:scale-[1.02]"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute top-6 left-6">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-black" />
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-400">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="group/btn flex items-center text-yellow-400 hover:text-yellow-300 font-semibold transition-colors">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;