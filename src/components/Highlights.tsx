import React from 'react';
import { Dumbbell, Users, Flame, Apple } from 'lucide-react';
import { highlights } from '../data/content';

const iconMap = {
  Dumbbell: Dumbbell,
  Users: Users,
  Flame: Flame,
  Apple: Apple,
};

const Highlights: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => {
            const IconComponent = iconMap[highlight.icon as keyof typeof iconMap];
            
            return (
              <div 
                key={index}
                className="text-center group animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary-500/25">
                  <IconComponent className="h-10 w-10 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Highlights;