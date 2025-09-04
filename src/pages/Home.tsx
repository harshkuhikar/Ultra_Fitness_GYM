import React from 'react';
import Hero from '../components/Hero';
import Highlights from '../components/Highlights';
import TestimonialsSlider from '../components/TestimonialsSlider';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Award } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Highlights />
      
      {/* Why Choose Us Section */}
      <section className="py-20 bg-dark-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose{' '}
              <span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                Ultra Fitness?
              </span>
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              We're not just another gym. We're your partners in transformation, 
              dedicated to helping you achieve extraordinary results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group animate-slideInLeft">
              <div className="bg-gradient-to-br from-primary-500/20 to-primary-400/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300">
                <Award className="h-10 w-10 text-primary-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary-500 transition-colors duration-300">
                Premium Experience
              </h3>
              <p className="text-gray-300 leading-relaxed">
                State-of-the-art equipment, luxurious facilities, and an atmosphere 
                that motivates you to push beyond your limits every single day.
              </p>
            </div>

            <div className="text-center group animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-primary-500/20 to-primary-400/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300">
                <Star className="h-10 w-10 text-primary-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary-500 transition-colors duration-300">
                Expert Guidance
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Our certified trainers bring years of experience and passion, 
                creating personalized programs that deliver real, measurable results.
              </p>
            </div>

            <div className="text-center group animate-slideInRight">
              <div className="bg-gradient-to-br from-primary-500/20 to-primary-400/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300">
                <Clock className="h-10 w-10 text-primary-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary-500 transition-colors duration-300">
                Flexible Schedule
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Open 6 AM to 10 PM with 24/7 access for premium members. 
                Train on your schedule with classes and sessions that fit your lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSlider />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Transformation?
          </h2>
          <p className="text-primary-100 text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of members who have already transformed their lives. 
            Your journey to the best version of yourself starts today.
          </p>
          <Link
            to="/membership"
            className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:bg-gray-100 hover:shadow-2xl transform hover:scale-105 group"
          >
            Get Started Today
            <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;