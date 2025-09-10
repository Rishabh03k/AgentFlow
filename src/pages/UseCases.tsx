import React from 'react';
import { Settings, Users, MessageCircle, Zap, ArrowRight, CheckCircle } from 'lucide-react';

const UseCases: React.FC = () => {
  const useCases = [
    {
      icon: <Settings className="w-12 h-12" />,
      title: "IT Operations",
      description: "Automate incident response, system monitoring, and infrastructure management with intelligent AI agents.",
      features: [
        "Automated incident detection and response",
        "System health monitoring and alerts",
        "Infrastructure provisioning and scaling",
        "Log analysis and root cause identification"
      ],
      metrics: [
        { label: "Incident Resolution Time", value: "75% faster" },
        { label: "System Uptime", value: "99.9%" },
        { label: "Manual Tasks Reduced", value: "80%" }
      ],
      cta: "Optimize IT Operations"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Sales Automation",
      description: "Streamline lead qualification, follow-ups, and customer engagement with AI-powered sales workflows.",
      features: [
        "Intelligent lead scoring and routing",
        "Automated email sequences and follow-ups",
        "CRM integration and data enrichment",
        "Meeting scheduling and coordination"
      ],
      metrics: [
        { label: "Lead Conversion Rate", value: "45% increase" },
        { label: "Sales Cycle Time", value: "30% shorter" },
        { label: "Revenue Growth", value: "2.3x boost" }
      ],
      cta: "Boost Sales Performance"
    },
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: "Internal Knowledge Chat",
      description: "Create intelligent chatbots that can access and understand your company's internal knowledge base.",
      features: [
        "Document ingestion and indexing",
        "Natural language query processing",
        "Multi-source knowledge synthesis",
        "Role-based access controls"
      ],
      metrics: [
        { label: "Query Response Time", value: "10x faster" },
        { label: "Knowledge Accessibility", value: "95% coverage" },
        { label: "Employee Productivity", value: "40% increase" }
      ],
      cta: "Unlock Company Knowledge"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Enterprise Automation",
      description: "Scale business processes across departments with comprehensive workflow automation and AI integration.",
      features: [
        "Cross-department workflow orchestration",
        "Compliance and approval workflows",
        "Data processing and transformation",
        "Reporting and analytics automation"
      ],
      metrics: [
        { label: "Process Efficiency", value: "60% improvement" },
        { label: "Error Reduction", value: "90% fewer errors" },
        { label: "Cost Savings", value: "$2M annually" }
      ],
      cta: "Transform Operations"
    }
  ];

  const industries = [
    {
      name: "Healthcare",
      applications: ["Patient data analysis", "Appointment scheduling", "Treatment recommendations"],
      color: "from-red-500 to-pink-500"
    },
    {
      name: "Financial Services",
      applications: ["Fraud detection", "Risk assessment", "Customer onboarding"],
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "E-commerce",
      applications: ["Inventory management", "Customer support", "Personalization"],
      color: "from-purple-500 to-indigo-500"
    },
    {
      name: "Manufacturing",
      applications: ["Quality control", "Supply chain optimization", "Predictive maintenance"],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent">
              Use Cases & Success Stories
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Discover how teams across industries are transforming their workflows with AgentFlow's AI-powered automation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Use Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {useCases.map((useCase, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-xl border border-blue-500/30">
                      <div className="text-blue-400">
                        {useCase.icon}
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold">{useCase.title}</h2>
                  </div>
                  
                  <p className="text-xl text-gray-300 mb-8">{useCase.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {useCase.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="group bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-green-600 transition-all flex items-center">
                    {useCase.cta}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700">
                    <h3 className="text-xl font-semibold mb-6">Key Results</h3>
                    <div className="space-y-6">
                      {useCase.metrics.map((metric, i) => (
                        <div key={i} className="flex justify-between items-center p-4 bg-gray-700/30 rounded-lg">
                          <span className="text-gray-300">{metric.label}</span>
                          <span className="text-2xl font-bold text-green-400">{metric.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Trusted Across Industries</h2>
            <p className="text-xl text-gray-300">AgentFlow adapts to your industry's unique needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="group">
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all h-full">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${industry.color} mb-4 opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                  <h3 className="text-xl font-semibold mb-4">{industry.name}</h3>
                  <ul className="space-y-2">
                    {industry.applications.map((app, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {app}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-300">Real results from real customers</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 rounded-xl p-8 border border-blue-500/30">
              <div className="text-4xl font-bold text-blue-400 mb-2">500%</div>
              <div className="text-sm text-blue-300 mb-4">ROI in first year</div>
              <p className="text-gray-300 mb-4">"AgentFlow transformed our customer service. We now handle 5x more inquiries with the same team size."</p>
              <p className="text-sm font-semibold">— Sarah Johnson, VP Operations</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 rounded-xl p-8 border border-green-500/30">
              <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-sm text-green-300 mb-4">Automated operations</div>
              <p className="text-gray-300 mb-4">"Our IT team sleeps better knowing AgentFlow is monitoring and responding to issues around the clock."</p>
              <p className="text-sm font-semibold">— Michael Chen, CTO</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 rounded-xl p-8 border border-purple-500/30">
              <div className="text-4xl font-bold text-purple-400 mb-2">90%</div>
              <div className="text-sm text-purple-300 mb-4">Time savings</div>
              <p className="text-gray-300 mb-4">"Data processing that used to take days now happens in minutes. We can focus on strategy instead of manual work."</p>
              <p className="text-sm font-semibold">— Lisa Rodriguez, Data Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Transform Your Use Case?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join hundreds of companies already automating their workflows with AgentFlow
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all">
                Start Your Free Trial
              </button>
              <button className="border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-500 transition-all">
                Schedule a Custom Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UseCases;