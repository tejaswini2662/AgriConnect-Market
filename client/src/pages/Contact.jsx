import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24 bg-gray-50 min-h-screen">
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-600">Have questions or feedback? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm flex items-start space-x-4 border border-gray-100">
                <div className="bg-primary-50 p-3 rounded-2xl">
                    <Mail className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">Email Us</h3>
                    <p className="text-gray-500">support@agriconnect.com</p>
                </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm flex items-start space-x-4 border border-gray-100">
                <div className="bg-secondary-50 p-3 rounded-2xl">
                    <Phone className="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">Call Us</h3>
                    <p className="text-gray-500">+1 (555) 123-4567</p>
                </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm flex items-start space-x-4 border border-gray-100">
                <div className="bg-primary-50 p-3 rounded-2xl">
                    <MapPin className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">Visit Us</h3>
                    <p className="text-gray-500">123 Farm Road, Green Valley, CA 90210</p>
                </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
                {submitted ? (
                    <div className="text-center py-12">
                        <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
                            <Send className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h2>
                        <p className="text-gray-500">Thank you for reaching out. Our team will get back to you shortly.</p>
                        <button onClick={() => setSubmitted(false)} className="mt-8 text-primary-600 font-bold hover:underline">Send another message</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                <input type="text" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 transition-all" placeholder="John" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input type="text" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 transition-all" placeholder="Doe" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input type="email" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 transition-all" placeholder="john@example.com" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                            <input type="text" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 transition-all" placeholder="How can we help?" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea rows="5" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 transition-all" placeholder="Write your message here..." required></textarea>
                        </div>
                        <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all">
                            Send Message
                        </button>
                    </form>
                )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
