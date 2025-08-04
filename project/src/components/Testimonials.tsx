import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Alexandru Popescu',
      car: 'BMW M3',
      rating: 5,
      text: 'Exceptional service! My BMW looks better than when I first bought it. The ceramic coating is incredible - water just rolls off. Highly recommend ZETT DETAILING!',
      initials: 'AP'
    },
    {
      name: 'Maria Ionescu',
      car: 'Mercedes C-Class',
      rating: 5,
      text: 'Professional, punctual, and perfectionist. They transformed my car completely. The attention to detail is outstanding. Will definitely be returning!',
      initials: 'MI'
    },
    {
      name: 'Andrei Radu',
      car: 'Audi A4',
      rating: 5,
      text: 'Best detailing service in Romania! The paint correction removed all the swirl marks and scratches. My car looks showroom fresh. Worth every penny!',
      initials: 'AR'
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="text-yellow-400">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about their experience with ZETT DETAILING.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-800 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-black font-bold text-lg">{testimonial.initials}</span>
                </div>
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.car}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <div className="relative">
                <Quote className="w-8 h-8 text-yellow-400/20 absolute -top-2 -left-2" />
                <p className="text-gray-300 leading-relaxed pl-6">
                  {testimonial.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 text-yellow-400 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            <span className="text-2xl font-bold">5.0</span>
          </div>
          <p className="text-gray-400">Average rating from 150+ satisfied customers</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;