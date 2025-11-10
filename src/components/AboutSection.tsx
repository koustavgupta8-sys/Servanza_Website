import { CheckCircle, Award, Users, Clock } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Quality Service,
                <span className="text-green-500"> Guaranteed</span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                We're committed to providing exceptional home services with a focus on quality, 
                reliability, and customer satisfaction. Our team of trained professionals ensures 
                your home gets the care it deserves.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Trained & Verified Professionals",
                "100% Satisfaction Guarantee", 
                "Eco-Friendly Cleaning Products",
                "24/7 Customer Support"
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Award className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold">5+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Users className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm text-gray-400">Services Done</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Clock className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold">98%</div>
                <div className="text-sm text-gray-400">On-Time Rate</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-black/80 rounded-3xl p-8 shadow-2xl border border-green-500/20">
              <div className="text-center space-y-6">
                <h3 className="text-2xl font-bold">Why Choose Servanza?</h3>
                
                <div className="space-y-4">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-green-500 mb-2">🛡️ Fully Insured</h4>
                    <p className="text-gray-300 text-sm">All our services are covered by comprehensive insurance for your peace of mind.</p>
                  </div>
                  
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-green-500 mb-2">🏆 Quality Assured</h4>
                    <p className="text-gray-300 text-sm">We maintain the highest standards with regular quality checks and customer feedback.</p>
                  </div>
                  
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-green-500 mb-2">🌿 Eco-Friendly</h4>
                    <p className="text-gray-300 text-sm">We use environmentally safe products that are safe for your family and pets.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}