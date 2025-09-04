import React from 'react';
import { User, Dumbbell, Heart, Activity, Sparkles, Apple, ArrowRight } from 'lucide-react';
import { services } from '../data/content';
import { Link } from 'react-router-dom';

const iconMap = {
  User: User,
  Dumbbell: Dumbbell,
  Heart: Heart,
  Activity: Activity,
  Sparkles: Sparkles,
  Apple: Apple,
};

const Services: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-950 to-dark-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Fitness Programs &{' '}
              <span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Discover our comprehensive range of fitness services designed to help you 
              achieve your goals, regardless of your current fitness level.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap];
              
              return (
                <div 
                  key={service.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-primary-200 p-8 group transition-all duration-300 hover:-translate-y-2 animate-scaleIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-gradient-to-br from-primary-500 to-primary-400 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-dark-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-primary-500 rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="text-primary-600 font-semibold hover:text-primary-700 flex items-center group-hover:translate-x-2 transition-all duration-300">
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-dark-950 to-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fadeInUp">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Fitness Journey?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Choose from our variety of programs and start your transformation with expert guidance and premium facilities.
          </p>
          <Link
            to="/membership"
            className="inline-flex items-center bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:from-primary-500 hover:to-primary-400 hover:shadow-2xl hover:shadow-primary-500/30 transform hover:scale-105 group"
          >
            View Membership Plans
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;