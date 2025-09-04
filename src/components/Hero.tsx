import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Play } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-dark-950 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Gym Equipment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-950/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 hero-content">
        <div className="max-w-4xl">
          <div className="animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Transform Your{" "}
              <span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                Body
              </span>
              . <br className="hidden sm:block" />
              Elevate Your{" "}
              <span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                Life
              </span>
              .
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              At The Ultra Fitness Gym, we don't just train bodies – we
              transform lifestyles. Join our community of champions and discover
              your ultimate potential.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/membership"
                className="inline-flex items-center bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:from-primary-500 hover:to-primary-400 hover:shadow-2xl hover:shadow-primary-500/30 transform hover:scale-105 group"
              >
                Join Now
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>

              <button className="inline-flex items-center bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-white/20 hover:border-primary-500/50 transform hover:scale-105 group">
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Book Free Trial
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
              <div className="text-center group">
                <div className="text-3xl font-bold text-primary-500 mb-2 group-hover:scale-110 transition-transform duration-300">
                  500+
                </div>
                <div className="text-gray-300 text-sm">Happy Members</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-primary-500 mb-2 group-hover:scale-110 transition-transform duration-300">
                  50+
                </div>
                <div className="text-gray-300 text-sm">Expert Trainers</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-primary-500 mb-2 group-hover:scale-110 transition-transform duration-300">
                  5+
                </div>
                <div className="text-gray-300 text-sm">Years Experience</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-primary-500 mb-2 group-hover:scale-110 transition-transform duration-300">
                  24/7
                </div>
                <div className="text-gray-300 text-sm">Gym Access</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
