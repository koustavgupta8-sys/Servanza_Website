import { Phone, Mail, MessageCircle, Clock, MapPin, Headphones } from 'lucide-react';
import { Button } from './ui/button';

export function SupportSection() {
  return (
    <section className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            We're Here to
            <span className="text-green-500"> Help</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our dedicated support team is available 24/7 to assist you with any questions 
            or concerns. Your satisfaction is our priority.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-gray-700 rounded-2xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Call Us</h3>
                  <p className="text-gray-300">Speak directly with our support team</p>
                </div>
              </div>
              <p className="text-green-400 font-medium mb-3">+91 98765 43210</p>
              <Button className="bg-green-500 hover:bg-green-600 text-black">
                Call Now
              </Button>
            </div>

            <div className="bg-gray-700 rounded-2xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Email Support</h3>
                  <p className="text-gray-300">Send us your questions anytime</p>
                </div>
              </div>
              <p className="text-green-400 font-medium mb-3">support@servanza.com</p>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                Send Email
              </Button>
            </div>

            <div className="bg-gray-700 rounded-2xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Live Chat</h3>
                  <p className="text-gray-300">Get instant help through chat</p>
                </div>
              </div>
              <p className="text-green-400 font-medium mb-3">Available 24/7</p>
              <Button className="bg-purple-500 hover:bg-purple-600 text-white">
                Start Chat
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-black/80 rounded-3xl p-8 shadow-2xl border border-green-500/20">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold">Support Hours</h3>
                
                <div className="space-y-4">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock className="w-5 h-5 text-green-500" />
                      <span className="font-medium">Support Hours</span>
                    </div>
                    <div className="space-y-2 text-gray-300">
                      <div className="flex justify-between">
                        <span>Monday - Friday:</span>
                        <span className="text-green-400">24/7 Available</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Weekend:</span>
                        <span className="text-green-400">24/7 Available</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Emergency:</span>
                        <span className="text-green-400">Always Available</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h4 className="font-bold mb-3">Frequently Asked Questions</h4>
                    <div className="space-y-2 text-sm text-gray-300">
                      <p>• How do I book a service?</p>
                      <p>• What if I'm not satisfied?</p>
                      <p>• Are your cleaners verified?</p>
                      <p>• Can I reschedule my appointment?</p>
                    </div>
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