import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Truck, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Farm background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Fresh from the Farm <br />
              <span className="text-primary-400">Direct to You.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light leading-relaxed">
              Connect directly with local farmers. No middlemen. Fair prices. fresher produce.
              Experience the true taste of nature.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/marketplace">
                <button className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-primary-500/30 transition-all flex items-center gap-2">
                  Shop Now <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link to="/register">
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-lg transition-all">
                  Join as Farmer
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why AgriConnect?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">We're revolutionizing the agricultural supply chain by building trust and transparency.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Leaf className="w-8 h-8 text-primary-600" />, title: "100% Organic", desc: "Sourced directly from certified organic farms near you." },
              { icon: <Truck className="w-8 h-8 text-primary-600" />, title: "Fast Delivery", desc: "Farm to table in record time. Freshness guaranteed." },
              { icon: <ShieldCheck className="w-8 h-8 text-primary-600" />, title: "Secure Payments", desc: "Safe transactions for both farmers and buyers." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 text-center"
              >
                <div className="bg-primary-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">What People Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-3xl relative">
                    <Star className="w-6 h-6 text-yellow-400 absolute top-8 right-8 fill-current" />
                    <p className="text-gray-600 italic mb-6">"AgriConnect has transformed how I sell my produce. I get better prices and connect with loyal customers directly."</p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                             <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900">John Doe</h4>
                            <span className="text-sm text-primary-600">Organic Farmer</span>
                        </div>
                    </div>
                </div>
                 <div className="bg-gray-50 p-8 rounded-3xl relative">
                    <Star className="w-6 h-6 text-yellow-400 absolute top-8 right-8 fill-current" />
                    <p className="text-gray-600 italic mb-6">"The quality of vegetables I get here is unmatched. Super fresh and I love knowing exactly where my food comes from."</p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                             <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900">Sarah Smith</h4>
                            <span className="text-sm text-primary-600">Happy Customer</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-900 text-white text-center">
         <h2 className="text-3xl font-bold mb-6">Ready to taste the difference?</h2>
         <Link to="/marketplace">
            <button className="bg-white text-primary-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                Start Shopping
            </button>
         </Link>
      </section>
    </div>
  );
};

export default Home;
