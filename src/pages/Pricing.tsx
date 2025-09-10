import React, { useState } from 'react';
import { Check, X, ArrowRight, Zap, Users, Shield, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Free",
      price: { monthly: 0, annual: 0 },
      description: "Perfect for individuals and small teams getting started with AI workflows",
      features: [
        "Up to 3 workflows",
        "100 workflow executions/month",
        "Basic AI model integration",
        "Community support",
        "Standard templates library",
        "Email notifications"
      ],
      limitations: [
        "No custom integrations",
        "No advanced analytics",
        "No priority support",
        "No SSO integration"
      ],
      cta: "Start Free",
      popular: false,
      color: "from-gray-600 to-gray-700"
    },
    {
      name: "Pro",
      price: { monthly: 49, annual: 39 },
      description: "Ideal for growing teams that need advanced features and integrations",
      features: [
        "Unlimited workflows",
        "10,000 workflow executions/month",
        "Advanced AI model support",
        "Custom API integrations",
        "Priority support",
        "Advanced analytics & monitoring",
        "Team collaboration tools",
        "Custom templates",
        "Webhook support",
        "Version control",
        "Role-based access control"
      ],
      limitations: [
        "No on-premise deployment",
        "No SSO integration",
        "No dedicated support"
      ],
      cta: "Start Pro Trial",
      popular: true,
      color: "from-blue-500 to-green-500"
    },
    {
      name: "Enterprise",
      price: { monthly: "Custom", annual: "Custom" },
      description: "For large organizations requiring advanced security and dedicated support",
      features: [
        "Unlimited workflows & executions",
        "All AI model integrations",
        "On-premise deployment",
        "SSO & SAML integration",
        "Advanced RBAC",
        "Dedicated customer success manager",
        "24/7 priority support",
        "Custom training sessions",
        "SLA guarantees",
        "Advanced security features",
        "Compliance certifications",
        "Custom integrations",
        "Multi-region deployment",
        "Audit logging",
        "API rate limit increases"
      ],
      limitations: [],
      cta: "Contact Sales",
      popular: false,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const addOns = [
    {
      name: "Additional Executions",
      price: "$0.01 per execution",
      description: "Scale beyond your plan limits"
    },
    {
      name: "Premium AI Models",
      price: "$29/month",
      description: "Access to GPT-4, Claude, and other premium models"
    },
    {
      name: "Advanced Analytics",
      price: "$19/month",
      description: "Detailed workflow performance insights"
    },
    {
      name: "Priority Support",
      price: "$99/month",
      description: "24/7 support with < 2 hour response time"
    }
  ];

  const faqs = [
    {
      question: "Can I change my plan at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
    },
    {
      question: "What happens if I exceed my execution limits?",
      answer: "We'll notify you when you approach your limits. You can purchase additional executions or upgrade your plan to continue running workflows."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 14-day money-back guarantee for all paid plans. If you're not satisfied, we'll provide a full refund."
    },
    {
      question: "Is there a setup fee for Enterprise plans?",
      answer: "No, there are no setup fees for any of our plans. Enterprise customers get dedicated onboarding support included."
    },
    {
      question: "Can I host AgentFlow on my own servers?",
      answer: "Yes, on-premise deployment is available for Enterprise customers. Contact our sales team to discuss your requirements."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and wire transfers for Enterprise customers. Annual plans receive a 20% discount."
    }
  ];

  const testimonials = [
    {
      quote: "AgentFlow's pricing is incredibly fair. We've saved thousands compared to building our own solution.",
      author: "Sarah Johnson",
      role: "VP of Operations",
      company: "TechCorp",
      plan: "Pro"
    },
    {
      quote: "The Enterprise support has been phenomenal. Our ROI was positive within the first quarter.",
      author: "Michael Chen",
      role: "CTO",
      company: "ScaleUp Inc.",
      plan: "Enterprise"
    },
    {
      quote: "Started with the free plan and quickly upgraded to Pro. The value is unmatched.",
      author: "Lisa Rodriguez",
      role: "Automation Lead",
      company: "DataFlow",
      plan: "Pro"
    }
  ];

  const getPrice = (plan: any) => {
    if (plan.price.monthly === "Custom") return "Custom";
    const price = isAnnual ? plan.price.annual : plan.price.monthly;
    return price === 0 ? "Free" : `$${price}`;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Start free and scale as you grow. No hidden fees, no surprises.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4">
              <span className={`font-medium ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isAnnual ? 'bg-gradient-to-r from-blue-500 to-green-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAnnual ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`font-medium ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
                Annual
              </span>
              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                Save 20%
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-gray-800/50 rounded-2xl border transition-all hover:transform hover:scale-105 ${
                  plan.popular 
                    ? 'border-blue-500/50 shadow-xl shadow-blue-500/20' 
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                      <Star className="w-4 h-4 mr-2" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                    
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl font-bold">
                        {getPrice(plan)}
                      </span>
                      {plan.price.monthly !== "Custom" && plan.price.monthly !== 0 && (
                        <span className="text-gray-400">
                          /{isAnnual ? 'year' : 'month'}
                        </span>
                      )}
                    </div>
                    
                    {isAnnual && plan.price.monthly !== "Custom" && plan.price.monthly !== 0 && (
                      <p className="text-sm text-green-400 mt-1">
                        ${plan.price.monthly}/month billed annually
                      </p>
                    )}
                  </div>
                  
                  <button className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all mb-8 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white hover:from-blue-600 hover:to-green-600 transform hover:scale-105'
                      : 'border-2 border-gray-600 text-white hover:border-blue-500'
                  }`}>
                    {plan.cta}
                  </button>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3 text-green-400">Included:</h4>
                      <ul className="space-y-2">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-start space-x-3">
                            <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {plan.limitations.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-3 text-gray-400">Not included:</h4>
                        <ul className="space-y-2">
                          {plan.limitations.map((limitation, i) => (
                            <li key={i} className="flex items-start space-x-3">
                              <X className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-500 text-sm">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Add-ons & Extensions</h2>
            <p className="text-xl text-gray-300">Customize your plan with additional features</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all">
                <h3 className="font-semibold mb-2">{addon.name}</h3>
                <div className="text-2xl font-bold text-blue-400 mb-3">{addon.price}</div>
                <p className="text-gray-400 text-sm">{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-300">Real feedback from real customers</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-800/50 rounded-xl p-8 border border-gray-700">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                    <p className="text-sm text-gray-500">{testimonial.company}</p>
                  </div>
                  <div className="text-sm bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
                    {testimonial.plan}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-300">Everything you need to know about our pricing</p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-800/50 rounded-xl p-8 border border-gray-700">
                <h3 className="font-semibold text-lg mb-4">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Need a Custom Solution?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              Our Enterprise team can create a custom plan that fits your specific requirements and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
                Contact Sales
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-white/50 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join thousands of teams already building the future with AgentFlow
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all flex items-center justify-center">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-500 transition-all">
                View All Features
              </button>
            </div>
            
            <div className="mt-8 text-gray-400 text-sm">
              No credit card required • 14-day free trial • Cancel anytime
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;