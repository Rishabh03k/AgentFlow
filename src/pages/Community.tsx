import React from 'react';
import { MessageCircle, Calendar, Users, Award, ArrowRight, Star, Github, Twitter } from 'lucide-react';

const Community: React.FC = () => {
  const communityStats = [
    { label: "Community Members", value: "15,000+", icon: <Users className="w-8 h-8" /> },
    { label: "Workflows Shared", value: "2,500+", icon: <Star className="w-8 h-8" /> },
    { label: "Monthly Events", value: "12+", icon: <Calendar className="w-8 h-8" /> },
    { label: "Success Stories", value: "500+", icon: <Award className="w-8 h-8" /> }
  ];

  const communityChannels = [
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: "Discord Community",
      description: "Join our active Discord server for real-time discussions, Q&A, and community support.",
      members: "12,000+ members",
      activity: "500+ daily messages",
      cta: "Join Discord",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Github className="w-12 h-12" />,
      title: "GitHub Discussions",
      description: "Contribute to our open-source projects, report issues, and collaborate on features.",
      members: "3,000+ contributors",
      activity: "50+ repos",
      cta: "View on GitHub",
      color: "from-gray-600 to-gray-800"
    },
    {
      icon: <Twitter className="w-12 h-12" />,
      title: "Twitter Community",
      description: "Follow us for product updates, tips, and community highlights.",
      members: "25,000+ followers",
      activity: "Daily updates",
      cta: "Follow Us",
      color: "from-blue-400 to-blue-600"
    }
  ];

  const upcomingEvents = [
    {
      date: "Dec 15",
      time: "2:00 PM PST",
      title: "AgentFlow Masterclass: Advanced Workflows",
      description: "Deep dive into complex multi-agent orchestration",
      attendees: 450,
      type: "Webinar"
    },
    {
      date: "Dec 22",
      time: "11:00 AM PST",
      title: "Community Showcase",
      description: "Members present their most innovative workflows",
      attendees: 200,
      type: "Community"
    },
    {
      date: "Jan 5",
      time: "10:00 AM PST",
      title: "2024 Product Roadmap Discussion",
      description: "Preview upcoming features and share your feedback",
      attendees: 800,
      type: "Product"
    }
  ];

  const featuredContributors = [
    {
      name: "Sarah Chen",
      role: "AI Automation Expert",
      contributions: "125 workflows shared",
      avatar: "SC",
      specialty: "Healthcare automation"
    },
    {
      name: "Marcus Rodriguez",
      role: "Developer Advocate",
      contributions: "200+ community answers",
      avatar: "MR",
      specialty: "API integrations"
    },
    {
      name: "Jennifer Walsh",
      role: "Enterprise Consultant",
      contributions: "50+ tutorials created",
      avatar: "JW",
      specialty: "Scalable workflows"
    },
    {
      name: "David Kim",
      role: "Open Source Contributor",
      contributions: "300+ code commits",
      avatar: "DK",
      specialty: "Core platform features"
    }
  ];

  const affiliateProgram = {
    benefits: [
      "30% commission on all referrals",
      "Exclusive partner resources",
      "Priority support access",
      "Co-marketing opportunities",
      "Monthly performance bonuses"
    ],
    requirements: [
      "Active AgentFlow user",
      "Strong online presence",
      "Alignment with our values",
      "Commitment to quality content"
    ]
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent">
              Join the AgentFlow Community
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Connect with thousands of developers, share workflows, and learn from AI automation experts worldwide.
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all">
              Join Our Discord
            </button>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {communityStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-xl p-6 border border-blue-500/30 mb-4 inline-block">
                  <div className="text-blue-400">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Channels */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Connect & Collaborate</h2>
            <p className="text-xl text-gray-300">Choose your preferred way to engage with the community</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {communityChannels.map((channel, index) => (
              <div key={index} className="group">
                <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-gray-600 transition-all h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${channel.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <div className="text-white">
                      {channel.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-4">{channel.title}</h3>
                  <p className="text-gray-400 mb-6">{channel.description}</p>
                  
                  <div className="space-y-2 mb-6 text-sm">
                    <div className="text-blue-400">{channel.members}</div>
                    <div className="text-green-400">{channel.activity}</div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-green-600 transition-all">
                    {channel.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-xl text-gray-300">Join our regular events and workshops</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all group cursor-pointer">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-2xl font-bold text-blue-400">{event.date}</div>
                  <div className="text-sm text-gray-400">{event.time}</div>
                  <div className="ml-auto">
                    <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">
                      {event.type}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">
                  {event.title}
                </h3>
                <p className="text-gray-400 mb-4">{event.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {event.attendees} registered
                  </div>
                  <button className="text-blue-400 font-semibold hover:text-blue-300 transition-colors flex items-center">
                    Register <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="border-2 border-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:border-blue-500 transition-all">
              View All Events
            </button>
          </div>
        </div>
      </section>

      {/* Featured Contributors */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Community Champions</h2>
            <p className="text-xl text-gray-300">Meet the amazing people driving our community forward</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredContributors.map((contributor, index) => (
              <div key={index} className="group">
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg group-hover:scale-110 transition-transform">
                    {contributor.avatar}
                  </div>
                  
                  <h3 className="font-semibold mb-1">{contributor.name}</h3>
                  <p className="text-sm text-blue-400 mb-2">{contributor.role}</p>
                  <p className="text-xs text-gray-400 mb-3">{contributor.contributions}</p>
                  <p className="text-sm text-gray-300">{contributor.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beta Program */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">Join Our Beta Program</h2>
              <p className="text-xl text-gray-300 mb-8">
                Get early access to new features and help shape the future of AgentFlow.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Early access to new features</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Direct feedback channel to product team</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Exclusive beta community access</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Special recognition and rewards</span>
                </div>
              </div>
              
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all">
                Apply for Beta Access
              </button>
            </div>
            
            <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700">
              <h3 className="text-xl font-semibold mb-6">Current Beta Features</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Advanced Multi-Agent Orchestration</h4>
                    <p className="text-sm text-gray-400">Complex agent communication patterns</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Real-time Workflow Collaboration</h4>
                    <p className="text-sm text-gray-400">Live editing with team members</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Enhanced Security Controls</h4>
                    <p className="text-sm text-gray-400">Advanced RBAC and audit logging</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Affiliate Program */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Affiliate Program</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Earn money by referring new users to AgentFlow. Join our partner network and grow your income.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 rounded-xl p-8 border border-green-500/30">
              <h3 className="text-2xl font-semibold mb-6 text-green-400">Program Benefits</h3>
              <ul className="space-y-3">
                {affiliateProgram.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                    <span className="text-gray-300">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 rounded-xl p-8 border border-blue-500/30">
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">Requirements</h3>
              <ul className="space-y-3 mb-8">
                {affiliateProgram.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                    <span className="text-gray-300">{requirement}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-green-600 transition-all">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Connect with like-minded developers and AI enthusiasts. Share knowledge, get help, and build the future together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-green-600 transition-all">
                Join Discord Community
              </button>
              <button className="border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-500 transition-all">
                Browse GitHub Projects
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;