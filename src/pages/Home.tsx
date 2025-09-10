import React from 'react';
import { ArrowRight, Play, Zap, Users, Shield, MessageCircle, Star, CheckCircle, GitBranch } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: "Teams of Agents",
      description: "Orchestrate multiple AI agents working together seamlessly"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "On-Prem & Self-Hosted",
      description: "Deploy on your own infrastructure for maximum security"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Chat with Your Data",
      description: "Connect to any data source and have natural conversations"
    }
  ];

  const testimonials = [
    {
      quote: "AgentFlow transformed our IT operations. We've automated 80% of our routine tasks.",
      author: "Sarah Chen",
      role: "CTO, TechCorp",
      company: "TechCorp"
    },
    {
      quote: "The visual workflow builder makes complex AI orchestration feel simple.",
      author: "Marcus Rodriguez",
      role: "VP Engineering, DataFlow",
      company: "DataFlow"
    },
    {
      quote: "Best ROI we've seen from any automation platform. Incredible results.",
      author: "Jennifer Walsh",
      role: "Operations Director, ScaleUp",
      company: "ScaleUp"
    }
  ];

  const templates = [
    {
      title: "Customer Support Bot",
      description: "Automated ticket routing and response",
      category: "Support"
    },
    {
      title: "Sales Lead Qualification",
      description: "Intelligent lead scoring and routing",
      category: "Sales"
    },
    {
      title: "Document Analysis",
      description: "Extract insights from PDFs and documents",
      category: "Analytics"
    },
    {
      title: "IT Incident Response",
      description: "Automated troubleshooting and escalation",
      category: "Operations"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-green-900/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent">
              Build Multi-Step Agentic
              <br />
              Workflows with Ease
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Create agentic systems on a single screen. Drag, drop, and integrate any LLM into your workflows.
              The future of automation is visual, intelligent, and effortless.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all transform hover:scale-105 flex items-center space-x-2">
                <span>Start Building</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-500 transition-all flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Explore Templates</span>
              </button>
            </div>
          </div>

          {/* Animated Workflow Builder Preview */}
          <div className="mt-20">
            <div className="relative bg-gray-800/50 rounded-2xl border border-gray-700 p-8 backdrop-blur-sm">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Visual Workflow Builder</h3>
                <p className="text-gray-400">Drag, drop, and connect AI agents with ease</p>
              </div>
              
              {/* Mock Workflow Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-lg p-6 text-center">
                  <Zap className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Input Agent</h4>
                  <p className="text-sm text-gray-400">Receive & process data</p>
                </div>
                <div className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-lg p-6 text-center">
                  <Users className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Processing Agent</h4>
                  <p className="text-sm text-gray-400">Analyze & transform</p>
                </div>
                <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 border border-green-500/30 rounded-lg p-6 text-center">
                  <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Output Agent</h4>
                  <p className="text-sm text-gray-400">Deliver results</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose AgentFlow?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Powerful features designed for modern AI-driven automation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all hover:transform hover:scale-105">
                <div className="text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Slider */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
            <p className="text-xl text-gray-300">See how teams are transforming their workflows</p>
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
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Template Library */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Start with Pre-built Templates</h2>
            <p className="text-xl text-gray-300">Jump-start your automation with industry-proven workflows</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template, index) => (
              <div key={index} className="group bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all cursor-pointer">
                <div className="text-sm text-blue-400 font-medium mb-2">{template.category}</div>
                <h3 className="font-semibold mb-3 group-hover:text-blue-400 transition-colors">{template.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{template.description}</p>
                <button className="text-blue-400 text-sm font-medium hover:text-blue-300 transition-colors flex items-center">
                  Use Template <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-green-600 transition-all">
              View All Templates
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Transform Your Workflows?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of teams already building the future with AgentFlow</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-white/50 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;