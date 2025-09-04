import React from 'react';
import { trainers } from '../data/content';
import { Star, Award, Calendar } from 'lucide-react';

const Trainers: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-950 to-dark-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Meet Our{' '}
              <span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                Expert Trainers
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Our certified trainers bring years of experience, passion, and dedication 
              to help you achieve your fitness goals safely and effectively.
            </p>
          </div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <div 
                key={trainer.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-primary-200 overflow-hidden group transition-all duration-300 hover:-translate-y-2 animate-scaleIn"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-primary-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                    {trainer.name}
                  </h3>
                  <p className="text-primary-600 font-semibold mb-4">{trainer.role}</p>
                  <p className="text-gray-600 mb-6 leading-relaxed">{trainer.specialization}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-700">
                      <Award className="h-4 w-4 text-primary-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">Certified Professional Trainer</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Calendar className="h-4 w-4 text-primary-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">Available for personal sessions</span>
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:from-primary-500 hover:to-primary-400 hover:shadow-lg transform hover:scale-105">
                    Book Session
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Train With Us */}
      <section className="py-20 bg-dark-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold mb-4">Why Train With Our Experts?</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Our trainers don't just count reps – they transform lives through personalized guidance, 
              motivation, and expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Personalized Programs",
                description: "Customized workouts based on your goals, fitness level, and preferences"
              },
              {
                title: "Expert Knowledge",
                description: "Certified professionals with years of experience in fitness and nutrition"
              },
              {
                title: "Continuous Support",
                description: "Ongoing motivation, progress tracking, and program adjustments"
              },
              {
                title: "Proven Results",
                description: "Track record of helping hundreds of members achieve their fitness goals"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="text-center group animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-br from-primary-500/20 to-primary-400/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                  <div className="w-8 h-8 bg-primary-500 rounded-full"></div>
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary-500 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trainers;