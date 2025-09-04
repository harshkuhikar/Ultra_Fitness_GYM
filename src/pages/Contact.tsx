import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-950 to-dark-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Get in{' '}
              <span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Ready to start your fitness journey? Contact us today to learn more about our programs, 
              schedule a tour, or book your free trial session.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="animate-slideInLeft">
              <h2 className="text-3xl font-bold text-dark-900 mb-6">Send us a Message</h2>
              
              {isSubmitted && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center animate-fadeIn">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                  <span className="text-green-700">Thank you! We'll get back to you within 24 hours.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your fitness goals or ask any questions..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 hover:from-primary-500 hover:to-primary-400 hover:shadow-xl hover:shadow-primary-500/30 transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="animate-slideInRight">
              <h2 className="text-3xl font-bold text-dark-900 mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Have questions? We're here to help! Reach out to us through any of the following channels, 
                or visit our gym for a personal tour.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors duration-300 group">
                  <Phone className="h-6 w-6 text-primary-500 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h3 className="font-semibold text-dark-900 mb-1">Phone & WhatsApp</h3>
                    <p className="text-gray-700 mb-1">+91-9876543210</p>
                    <p className="text-gray-500 text-sm">Mon - Sat: 6:00 AM - 10:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors duration-300 group">
                  <Mail className="h-6 w-6 text-primary-500 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h3 className="font-semibold text-dark-900 mb-1">Email</h3>
                    <p className="text-gray-700 mb-1">contact@theultrafitnessgym.com</p>
                    <p className="text-gray-500 text-sm">We reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors duration-300 group">
                  <MapPin className="h-6 w-6 text-primary-500 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h3 className="font-semibold text-dark-900 mb-1">Location</h3>
                    <p className="text-gray-700 mb-1">123 Fitness Street</p>
                    <p className="text-gray-700">Mumbai, Maharashtra 400001</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors duration-300 group">
                  <Clock className="h-6 w-6 text-primary-500 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h3 className="font-semibold text-dark-900 mb-1">Operating Hours</h3>
                    <p className="text-gray-700 mb-1">Monday - Saturday: 6:00 AM - 10:00 PM</p>
                    <p className="text-gray-700">Sunday: 7:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center transition-all duration-300 hover:from-green-500 hover:to-green-400 hover:shadow-lg transform hover:scale-105">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  WhatsApp Us Now
                </button>
                
                <button className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center transition-all duration-300 hover:from-primary-500 hover:to-primary-400 hover:shadow-lg transform hover:scale-105">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-3xl font-bold text-dark-900 mb-4">Visit Our Gym</h2>
            <p className="text-gray-600 text-lg">
              Located in the heart of Mumbai, easily accessible by public transport
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-scaleIn">
            <div className="aspect-w-16 aspect-h-9 h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.9234567890123!2d72.8776559!3d19.0759837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjUiTiA3MsKwNTInMzkuNiJF!5e0!3m2!1sen!2sin!4v1623456789012!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;