import React, { useState } from 'react';
import { BookOpen, Code, Play, ArrowRight, Search, ExternalLink } from 'lucide-react';

const Docs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState('getting-started');

  const sidebarSections = [
    {
      title: "Getting Started",
      id: "getting-started",
      items: [
        { title: "Quick Start", id: "quick-start" },
        { title: "Installation", id: "installation" },
        { title: "Your First Workflow", id: "first-workflow" },
        { title: "Basic Concepts", id: "basic-concepts" }
      ]
    },
    {
      title: "Workflow Builder",
      id: "workflow-builder",
      items: [
        { title: "Visual Editor", id: "visual-editor" },
        { title: "Node Types", id: "node-types" },
        { title: "Connections", id: "connections" },
        { title: "Testing & Debug", id: "testing-debug" }
      ]
    },
    {
      title: "AI Agents",
      id: "ai-agents",
      items: [
        { title: "Agent Configuration", id: "agent-config" },
        { title: "Multi-LLM Support", id: "multi-llm" },
        { title: "Custom Tools", id: "custom-tools" },
        { title: "Agent Orchestration", id: "orchestration" }
      ]
    },
    {
      title: "Integrations",
      id: "integrations",
      items: [
        { title: "API Connectors", id: "api-connectors" },
        { title: "Database Integration", id: "database-integration" },
        { title: "Webhooks", id: "webhooks" },
        { title: "Custom Integrations", id: "custom-integrations" }
      ]
    },
    {
      title: "API Reference",
      id: "api-reference",
      items: [
        { title: "REST API", id: "rest-api" },
        { title: "GraphQL", id: "graphql" },
        { title: "SDK", id: "sdk" },
        { title: "Authentication", id: "authentication" }
      ]
    }
  ];

  const quickStartGuides = [
    {
      icon: <Play className="w-8 h-8" />,
      title: "5-Minute Quick Start",
      description: "Build your first AI workflow in under 5 minutes",
      time: "5 min",
      difficulty: "Beginner",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "API Integration Tutorial",
      description: "Connect external APIs to your workflows",
      time: "15 min",
      difficulty: "Intermediate",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Advanced Agent Setup",
      description: "Create complex multi-agent workflows",
      time: "30 min",
      difficulty: "Advanced",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const popularArticles = [
    "How to connect OpenAI GPT-4 to your workflow",
    "Setting up database integrations",
    "Creating custom API connectors",
    "Workflow error handling best practices",
    "Deployment and scaling guide",
    "Security and authentication setup"
  ];

  const codeExample = `// Example: Creating a Custom Agent Node
import { AgentNode } from '@agentflow/core';

export class DocumentAnalyzer extends AgentNode {
  async execute(input) {
    const { document, analysisType } = input;
    
    // Process document with AI
    const result = await this.llm.analyze(document, {
      model: 'gpt-4',
      prompt: this.getAnalysisPrompt(analysisType),
      temperature: 0.1
    });
    
    return {
      summary: result.summary,
      insights: result.insights,
      confidence: result.confidence
    };
  }
  
  getAnalysisPrompt(type) {
    return \`Analyze this document for \${type}. 
             Provide a summary and key insights.\`;
  }
}`;

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent">
              Documentation & Guides
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Everything you need to build, deploy, and scale AI workflows with AgentFlow
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search documentation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start Guides */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Quick Start Guides</h2>
            <p className="text-xl text-gray-300">Get up and running fast with these step-by-step tutorials</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickStartGuides.map((guide, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-gray-600 transition-all h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${guide.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <div className="text-white">
                      {guide.icon}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-sm bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">{guide.time}</span>
                    <span className="text-sm bg-gray-700 text-gray-300 px-3 py-1 rounded-full">{guide.difficulty}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">{guide.title}</h3>
                  <p className="text-gray-400 mb-6">{guide.description}</p>
                  
                  <div className="flex items-center text-blue-400 font-semibold group-hover:text-blue-300 transition-colors">
                    Start Tutorial <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800/30 rounded-xl p-6 sticky top-8">
                <h3 className="font-semibold mb-6">Documentation</h3>
                <nav className="space-y-4">
                  {sidebarSections.map((section) => (
                    <div key={section.id}>
                      <button
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full text-left font-medium mb-2 transition-colors ${
                          activeSection === section.id ? 'text-blue-400' : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        {section.title}
                      </button>
                      <ul className="space-y-1 ml-4">
                        {section.items.map((item) => (
                          <li key={item.id}>
                            <a href={`#${item.id}`} className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                              {item.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="bg-gray-800/30 rounded-xl p-8">
                <h2 className="text-3xl font-bold mb-6">Getting Started with AgentFlow</h2>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-lg text-gray-300 mb-8">
                    Welcome to AgentFlow! This guide will help you create your first AI workflow in just a few minutes.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-white">Prerequisites</h3>
                  <ul className="text-gray-300 mb-8 space-y-2">
                    <li>• AgentFlow account (sign up for free)</li>
                    <li>• Basic understanding of workflows</li>
                    <li>• OpenAI API key (optional for AI features)</li>
                  </ul>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-white">Step 1: Create Your First Workflow</h3>
                  <p className="text-gray-300 mb-6">
                    Start by creating a new workflow in the AgentFlow dashboard. Click the "New Workflow" button and select a template or start from scratch.
                  </p>
                  
                  <div className="bg-gray-900 rounded-lg p-6 mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-400">example-workflow.js</span>
                      <button className="text-blue-400 hover:text-blue-300 text-sm">Copy</button>
                    </div>
                    <pre className="text-sm text-gray-300 overflow-x-auto">
                      <code>{codeExample}</code>
                    </pre>
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-white">Step 2: Add AI Nodes</h3>
                  <p className="text-gray-300 mb-6">
                    Drag AI nodes from the sidebar into your workflow canvas. Configure each node with your desired AI model and prompts.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-white">Step 3: Test and Deploy</h3>
                  <p className="text-gray-300 mb-8">
                    Use the built-in testing tools to verify your workflow behaves as expected, then deploy it to production with a single click.
                  </p>
                  
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
                    <h4 className="font-semibold text-blue-400 mb-2">💡 Pro Tip</h4>
                    <p className="text-gray-300">
                      Start with our pre-built templates to learn best practices, then customize them for your specific use case.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Popular Articles</h2>
              <div className="space-y-4">
                {popularArticles.map((article, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 group-hover:text-white transition-colors">{article}</span>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-8">API Reference</h2>
              <div className="space-y-4">
                <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                  <h3 className="font-semibold mb-3">REST API</h3>
                  <p className="text-gray-400 text-sm mb-4">Complete reference for AgentFlow REST API endpoints</p>
                  <a href="#" className="text-blue-400 hover:text-blue-300 font-medium">View Documentation →</a>
                </div>
                
                <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                  <h3 className="font-semibold mb-3">JavaScript SDK</h3>
                  <p className="text-gray-400 text-sm mb-4">Official SDK for integrating AgentFlow into your applications</p>
                  <a href="#" className="text-blue-400 hover:text-blue-300 font-medium">View Documentation →</a>
                </div>
                
                <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                  <h3 className="font-semibold mb-3">Webhooks</h3>
                  <p className="text-gray-400 text-sm mb-4">Set up real-time notifications for workflow events</p>
                  <a href="#" className="text-blue-400 hover:text-blue-300 font-medium">View Documentation →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Need Help Getting Started?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Our team is here to help you succeed with AgentFlow
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all">
                Join Community Discord
              </button>
              <button className="border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-500 transition-all">
                Schedule Support Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Docs;