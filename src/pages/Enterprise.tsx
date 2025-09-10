import React from 'react';
import { Shield, Server, Users, Lock, GitBranch, Award, ArrowRight, CheckCircle, Building } from 'lucide-react';

const Enterprise: React.FC = () => {
  const enterpriseFeatures = [
    {
      icon: <Server className="w-8 h-8" />,
      title: "On-Premise Deployment",
      description: "Deploy AgentFlow on your own infrastructure with complete control over data and security.",
      benefits: [
        "Air-gapped installation support",
        "Custom domain and branding",
        "Dedicated support team",
        "SLA guarantees"
      ]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "SSO & SAML Integration",
      description: "Seamlessly integrate with your existing identity management systems.",
      benefits: [
        "SAML 2.0 support",
        "Active Directory integration",
        "Okta, Azure AD compatibility",
        "Multi-factor authentication"
      ]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Advanced RBAC",
      description: "Granular role-based access control for teams and departments.",
      benefits: [
        "Custom role definitions",
        "Resource-level permissions",
        "Approval workflows",
        "Delegation capabilities"
      ]
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Enterprise Security",
      description: "Bank-level security with comprehensive compliance certifications.",
      benefits: [
        "SOC 2 Type II certified",
        "GDPR & CCPA compliant",
        "End-to-end encryption",
        "Regular security audits"
      ]
    },
    {
      icon: <GitBranch className="w-8 h-8" />,
      title: "Version Control & Governance",
      description: "Enterprise-grade workflow versioning and change management.",
      benefits: [
        "Git integration",
        "Change approval process",
        "Rollback capabilities",
        "Audit trail"
      ]
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Priority Support",
      description: "Dedicated support team with guaranteed response times.",
      benefits: [
        "24/7 priority support",
        "Dedicated customer success manager",
        "Custom training sessions",
        "Architecture consulting"
      ]
    }
  ];

  const securityCertifications = [
    { name: "SOC 2 Type II", status: "Certified" },
    { name: "ISO 27001", status: "Certified" },
    { name: "GDPR", status: "Compliant" },
    { name: "CCPA", status: "Compliant" },
    { name: "HIPAA", status: "Available" },
    { name: "FedRAMP", status: "In Progress" }
  ];

  const deploymentOptions = [
    {
      title: "Cloud Deployment",
      description: "Fully managed service in our secure cloud infrastructure",
      features: ["Global CDN", "Auto-scaling", "99.9% uptime SLA", "Managed updates"],
      bestFor: "Teams wanting enterprise features without infrastructure management"
    },
    {
      title: "Hybrid Deployment",
      description: "Combination of cloud and on-premise components",
      features: ["Sensitive data on-premise", "Cloud orchestration", "Flexible architecture", "Cost optimization"],
      bestFor: "Organizations with specific data residency requirements"
    },
    {
      title: "On-Premise Deployment",
      description: "Complete installation within your own infrastructure",
      features: ["Full data control", "Custom configurations", "Air-gapped support", "Integration flexibility"],
      bestFor: "Highly regulated industries with strict data requirements"
    }
  ];

  const enterpriseStats = [
    { label: "Enterprise Customers", value: "500+", description: "Fortune 500 companies trust AgentFlow" },
    { label: "Workflows Deployed", value: "50,000+", description: "Mission-critical workflows in production" },
    { label: "Uptime SLA", value: "99.9%", description: "Enterprise-grade reliability" },
    { label: "Data Centers", value: "12", description: "Global presence for low latency" }
  ];

  const customerLogos = [
    "TechCorp", "DataFlow Inc.", "AutoScale Systems", "SecureNet", "CloudFirst", "Enterprise Solutions"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent">
              Enterprise-Grade AI Workflows
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Deploy AI automation at scale with enterprise security, compliance, and support. Trusted by Fortune 500 companies worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all">
                Talk to Sales
              </button>
              <button className="border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-500 transition-all">
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Stats */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {enterpriseStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">{stat.value}</div>
                <div className="text-xl font-semibold mb-2">{stat.label}</div>
                <div className="text-gray-400 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Logos */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-8 text-gray-400">Trusted by Industry Leaders</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
              {customerLogos.map((logo, index) => (
                <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 text-center">
                  <div className="text-gray-400 font-semibold">{logo}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Enterprise Features</h2>
            <p className="text-xl text-gray-300">Built for scale, security, and enterprise requirements</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {enterpriseFeatures.map((feature, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-lg border border-blue-500/30 group-hover:border-blue-500/50 transition-colors">
                    <div className="text-blue-400 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-400">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-3" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment Options */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Flexible Deployment Options</h2>
            <p className="text-xl text-gray-300">Choose the deployment model that fits your organization's needs</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {deploymentOptions.map((option, index) => (
              <div key={index} className="group">
                <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all h-full">
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-blue-400 transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-gray-300 mb-6">{option.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-medium mb-3 text-gray-200">Key Features:</h4>
                    <ul className="space-y-2">
                      {option.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-400">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t border-gray-700 pt-6">
                    <div className="text-sm text-gray-500 mb-3">Best for:</div>
                    <div className="text-sm text-gray-300">{option.bestFor}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">Security & Compliance</h2>
              <p className="text-xl text-gray-300 mb-8">
                Bank-level security with comprehensive compliance certifications for the most regulated industries.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span>End-to-end encryption for all data</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span>Regular third-party security audits</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span>Zero-trust architecture</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span>Comprehensive audit logging</span>
                </div>
              </div>
              
              <button className="text-blue-400 font-semibold flex items-center hover:text-blue-300 transition-colors">
                View Security Documentation <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
            
            <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700">
              <h3 className="text-xl font-semibold mb-6">Certifications & Compliance</h3>
              <div className="grid grid-cols-2 gap-4">
                {securityCertifications.map((cert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                    <span className="font-medium">{cert.name}</span>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      cert.status === 'Certified' ? 'bg-green-500/20 text-green-400' :
                      cert.status === 'Compliant' ? 'bg-blue-500/20 text-blue-400' :
                      cert.status === 'Available' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-orange-500/20 text-orange-400'
                    }`}>
                      {cert.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Enterprise Support</h2>
            <p className="text-xl text-gray-300">Dedicated support team with guaranteed SLAs</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 rounded-xl p-8 border border-blue-500/30 text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Dedicated CSM</h3>
              <p className="text-gray-300 mb-6">Personal customer success manager assigned to your account</p>
              <div className="text-2xl font-bold text-blue-400">Included</div>
            </div>
            
            <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 rounded-xl p-8 border border-green-500/30 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-4">24/7 Priority Support</h3>
              <p className="text-gray-300 mb-6">Round-the-clock support with guaranteed response times</p>
              <div className="text-2xl font-bold text-green-400">&lt; 1 Hour</div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 rounded-xl p-8 border border-purple-500/30 text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Training & Consulting</h3>
              <p className="text-gray-300 mb-6">Custom training sessions and architecture consulting</p>
              <div className="text-2xl font-bold text-purple-400">Unlimited</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Scale Your AI Workflows?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join hundreds of enterprise customers who trust AgentFlow for their mission-critical automation needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all">
                Talk to Sales
              </button>
              <button className="border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-500 transition-all">
                Request Custom Demo
              </button>
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-gray-400 mb-4">Trusted by teams at:</p>
              <div className="flex justify-center items-center space-x-8 opacity-60">
                {customerLogos.slice(0, 4).map((logo, index) => (
                  <div key={index} className="text-gray-500 font-semibold">{logo}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Enterprise;