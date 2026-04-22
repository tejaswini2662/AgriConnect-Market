import { motion } from 'framer-motion';
import { Users, Sprout, Shield, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6"
          >
            Empowering Farmers, <br />
            <span className="text-primary-600">Nourishing Communities.</span>
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AgriConnect Market was born from a simple idea: that everyone deserves access to fresh, 
            locally-grown food, and every farmer deserves a fair price for their hard work.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We are on a mission to shorten the distance between the farm and your table. By removing 
              unnecessary middlemen, we ensure that farmers keep more of their earnings while 
              consumers get fresher, higher-quality produce.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe in transparency, sustainability, and the power of local communities to 
              support one another through fair trade and mutual respect.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-primary-50 p-8 rounded-3xl text-center">
                <Users className="w-10 h-10 text-primary-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">5,000+</h3>
                <p className="text-gray-500">Farmers</p>
            </div>
            <div className="bg-secondary-50 p-8 rounded-3xl text-center">
                <Sprout className="w-10 h-10 text-secondary-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">100k+</h3>
                <p className="text-gray-500">Products Sold</p>
            </div>
             <div className="bg-secondary-50 p-8 rounded-3xl text-center">
                <Globe className="w-10 h-10 text-secondary-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">50+</h3>
                <p className="text-gray-500">Regions Covered</p>
            </div>
            <div className="bg-primary-50 p-8 rounded-3xl text-center">
                <Shield className="w-10 h-10 text-primary-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">100%</h3>
                <p className="text-gray-500">Verified Quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-16">Meet Our Visionaries</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                  {[
                      { name: "Robert Green", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" },
                      { name: "Maria Garcia", role: "Head of Sustainability", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" },
                      { name: "David Chen", role: "CTO", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" }
                  ].map((member, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm text-center">
                          <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                          <h4 className="text-xl font-bold text-gray-900">{member.name}</h4>
                          <p className="text-primary-600 font-medium">{member.role}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>
    </div>
  );
};

export default About;
