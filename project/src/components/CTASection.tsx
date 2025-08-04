import React from 'react';
import { ArrowRight, Phone, Calendar } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-yellow-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Transform
              <span className="block text-yellow-400">Your Vehicle?</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of satisfied customers who trust ZETT DETAILING for premium auto care.
            </p>
            <p className="text-gray-400 max-w-xl mx-auto mb-12">
              Book your appointment today and experience the difference that professional detailing makes.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button className="group bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-5 rounded-lg font-bold text-xl transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/25 hover:scale-105 flex items-center space-x-3">
              <Calendar className="w-6 h-6" />
              <span>Book Appointment</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-10 py-5 rounded-lg font-bold text-xl transition-all duration-300 flex items-center space-x-3">
              <Phone className="w-6 h-6" />
              <span>Call Now</span>
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-gray-800">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Call Us</h3>
              <p className="text-gray-400">+40 123 456 789</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Working Hours</h3>
              <p className="text-gray-400">Mon-Sat: 8:00 - 18:00</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Quick Response</h3>
              <p className="text-gray-400">24h booking confirmation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;