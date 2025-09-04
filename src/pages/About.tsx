import React from 'react';
import { Target, Eye, Heart, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-950 to-dark-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                The Ultra Fitness Gym
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              More than just a fitness center – we're a community of strength, discipline, and transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slideInLeft">
              <img 
                src="https://images.pexels.com/photos/3838937/pexels-photo-3838937.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern Gym Interior"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            
            <div className="animate-slideInRight">
              <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                The Ultra Fitness Gym is more than just a fitness center – it's a community of strength, 
                discipline, and transformation. With world-class trainers, modern equipment, and customized programs, 
                we help you achieve your goals – whether it's building muscle, losing weight, or improving endurance.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Founded with the belief that fitness is not just about physical transformation, but about 
                building confidence, discipline, and a healthier lifestyle that extends beyond the gym walls.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl">
                  <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
                  <div className="text-gray-700">Happy Members</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl">
                  <div className="text-3xl font-bold text-primary-600 mb-2">5+</div>
                  <div className="text-gray-700">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-center animate-fadeInUp">
              <div className="bg-gradient-to-br from-primary-500 to-primary-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-dark-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To create a healthier, stronger, and more confident community by providing 
                world-class fitness experiences that inspire lasting lifestyle changes.
              </p>
            </div>

            <div className="text-center animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-primary-500 to-primary-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-dark-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower individuals through fitness, nutrition, and lifestyle coaching, 
                helping them unlock their full potential and achieve extraordinary results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-dark-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do at The Ultra Fitness Gym
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Community",
                description: "Building lasting relationships and supporting each other's fitness journeys"
              },
              {
                icon: Award,
                title: "Excellence",
                description: "Delivering the highest quality training, facilities, and member experience"
              },
              {
                icon: Target,
                title: "Results",
                description: "Focused on achieving measurable, sustainable transformations for every member"
              }
            ].map((value, index) => (
              <div key={index} className="text-center group animate-fadeInUp" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="bg-gradient-to-br from-primary-500/20 to-primary-400/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300">
                  <value.icon className="h-10 w-10 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary-500 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;