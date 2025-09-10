import React from 'react';
import { GitBranch, Zap, Code, Database, Settings, Shield, ArrowRight } from 'lucide-react';

const Product: React.FC = () => {
  const features = [
    {
      icon: <GitBranch className="w-8 h-8" />,
      title: "Visual Workflow Builder",
      description: "Drag and drop interface for creating complex multi-agent workflows with ease.",
      benefits: ["No-code workflow creation", "Real-time collaboration", "Version control", "Template library"]
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Hybrid Code + No-Code",
      description: "Switch between visual building and code when you need maximum flexibility.",
      benefits: ["Custom JavaScript nodes", "API integrations", "Advanced logic", "Developer-friendly"]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Custom API Integrations",
      description: "Connect to any API, database, or service with our extensive integration library.",
      benefits: ["1000+ integrations", "Custom connectors", "Real-time sync", "Data transformation"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Multi-LLM Support",
      description: "Use GPT-4, Claude, Gemini, and local models in the same workflow.",
      benefits: ["Model switching", "Cost optimization", "Fallback strategies", "Local deployment"]
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Advanced Orchestration",
      description: "Complex conditional logic, loops, and parallel processing capabilities.",
      benefits: ["Conditional branches", "Error handling", "Retry logic", "Performance monitoring"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Enterprise Security",
      description: "SOC 2 compliant with advanced security features for enterprise deployment.",
      benefits: ["SOC 2 Type II", "RBAC", "Audit logs", "Data encryption"]
    }
  ];

  const codeExample = `// Custom Node Example
export async function processDocument(input) {
  const { document, analysisType } = input;
  
  // Extract text from document
  const text = await extractText(document);
  
  // Analyze with AI
  const analysis = await llm.analyze(text, {
    type: analysisType,
    model: 'gpt-4',
    temperature: 0.1
  });
  
  return {
    summary: analysis.summary,
    insights: analysis.insights,
    confidence: analysis.confidence
  };
}`;

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent">
              The Complete AI Workflow Platform
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Build, deploy, and scale agentic AI workflows with our comprehensive platform that combines visual simplicity with code-level power.
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all transform hover:scale-105">
              Try the Platform
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-300">Everything you need to build sophisticated AI workflows</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {features.map((feature, index) => (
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
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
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

      {/* Code Example Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Code When You Need It
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Start with visual workflows, then dive into code for complex logic. Our hybrid approach gives you the best of both worlds.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                  <span>Custom JavaScript nodes</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                  <span>Full API access</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                  <span>Version control integration</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-4"></div>
                  <span>NPM package support</span>
                </li>
              </ul>
              <button className="text-blue-400 font-semibold flex items-center hover:text-blue-300 transition-colors">
                Learn more about custom nodes <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-400 ml-4">processDocument.js</span>
              </div>
              <pre className="text-sm text-gray-300 overflow-x-auto">
                <code>{codeExample}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Builder Demo */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Workflow Builder in Action</h2>
            <p className="text-xl text-gray-300">See how easy it is to create complex AI workflows</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <div className="relative">
              {/* Mock Workflow Canvas */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                {/* Start Node */}
                <div className="text-center">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-medium">Start</p>
                </div>

                {/* Arrow */}
                <div className="hidden md:block text-center">
                  <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                </div>

                {/* Process Node */}
                <div className="text-center">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Database className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-medium">Process Data</p>
                </div>

                {/* Arrow */}
                <div className="hidden md:block text-center">
                  <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                </div>

                {/* End Node */}
                <div className="text-center">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-medium">Output</p>
                </div>
              </div>

              {/* Workflow Properties Panel */}
              <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 text-green-400">Input Configuration</h4>
                  <p className="text-sm text-gray-300">Define triggers and data sources</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 text-blue-400">Processing Logic</h4>
                  <p className="text-sm text-gray-300">AI models and transformation rules</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 text-purple-400">Output Handling</h4>
                  <p className="text-sm text-gray-300">Format and route results</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Build Your First Workflow?</h2>
            <p className="text-xl mb-8 opacity-90">Start with our free tier and scale as you grow</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-white/50 transition-colors">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;