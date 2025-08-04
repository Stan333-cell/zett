import React from 'react';
import { Shield, Leaf, Award, Users } from 'lucide-react';

const WhyZett = () => {
  const features = [
    {
      icon: Shield,
      title: '100% Satisfaction Guarantee',
      description: 'We stand behind our work with a complete satisfaction guarantee on every service.'
    },
    {
      icon: Leaf,
      title: 'Premium Eco-Friendly Products',
      description: 'Only the finest, environmentally conscious products that are safe for your vehicle and the planet.'
    },
    {
      icon: Users,
      title: 'Over 500 Cars Detailed',
      description: 'Trusted by hundreds of satisfied customers across Romania for exceptional results.'
    },
    {
      icon: Award,
      title: 'Certified Ceramic Coating Experts',
      description: 'Professional certification in advanced ceramic coating application and paint protection.'
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose <span className="text-yellow-400">ZETT DETAILING</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're not just another detailing service. We're craftsmen dedicated to perfection, using premium techniques and products to deliver exceptional results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-800 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-yellow-500/25 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyZett;