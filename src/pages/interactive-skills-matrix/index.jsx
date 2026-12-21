import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SkillCard from './components/SkillCard';
import CategoryFilter from './components/CategoryFilter';
import SkillTimeline from './components/SkillTimeline';
import LearningPathSuggestions from './components/LearningPathSuggestions';
import SkillDetailModal from './components/SkillDetailModal';
import SkillsMatrix from './components/SkillsMatrix';

const InteractiveSkillsMatrix = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2024);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'matrix'

  // Mock skills data
  const skillsData = [
    // Frontend Development
    {
      id: 1,
      name: 'React.js',
      category: 'Frontend',
      proficiency: 'Expert',
      percentage: 95,
      experience: '3 years',
      projectCount: 8,
      icon: 'Code2',
      recentProjects: [
        'TechBlog Portfolio',
        'Task Management Dashboard',
        'E-commerce Platform'
      ],
      learningTimeline: 'Started in CS 4640, mastered through personal projects'
    },
    {
      id: 2,
      name: 'TypeScript',
      category: 'Frontend',
      proficiency: 'Advanced',
      percentage: 85,
      experience: '2 years',
      projectCount: 5,
      icon: 'FileCode',
      recentProjects: [
        'Type-safe API Client',
        'Component Library',
        'Data Visualization Tool'
      ],
      learningTimeline: 'Self-taught for better code quality and maintainability'
    },
    {
      id: 3,
      name: 'Next.js',
      category: 'Frontend',
      proficiency: 'Advanced',
      percentage: 80,
      experience: '1.5 years',
      projectCount: 4,
      icon: 'Globe',
      recentProjects: [
        'Portfolio Website',
        'Blog Platform',
        'Documentation Site'
      ],
      learningTimeline: 'Learned for SSR and performance optimization'
    },
    {
      id: 4,
      name: 'Tailwind CSS',
      category: 'Frontend',
      proficiency: 'Expert',
      percentage: 90,
      experience: '2.5 years',
      projectCount: 12,
      icon: 'Palette',
      recentProjects: [
        'Design System',
        'Responsive Layouts',
        'Component Styling'
      ],
      learningTimeline: 'Adopted for rapid UI development and consistency'
    },
    {
      id: 5,
      name: 'JavaScript',
      category: 'Frontend',
      proficiency: 'Expert',
      percentage: 92,
      experience: '4 years',
      projectCount: 15,
      icon: 'Zap',
      recentProjects: [
        'Interactive Animations',
        'DOM Manipulation',
        'API Integration'
      ],
      learningTimeline: 'Foundation language learned in CS 3240'
    },
    {
      id: 6,
      name: 'HTML/CSS',
      category: 'Frontend',
      proficiency: 'Expert',
      percentage: 95,
      experience: '5 years',
      projectCount: 20,
      icon: 'Layout',
      recentProjects: [
        'Semantic Markup',
        'Responsive Design',
        'Accessibility Features'
      ],
      learningTimeline: 'Started with web fundamentals, continuously refined'
    },
    {
      id: 7,
      name: 'Vue.js',
      category: 'Frontend',
      proficiency: 'Intermediate',
      percentage: 70,
      experience: '8 months',
      projectCount: 2,
      icon: 'Layers',
      recentProjects: [
        'Admin Dashboard',
        'Form Builder'
      ],
      learningTimeline: 'Explored as alternative to React for specific projects'
    },
    {
      id: 8,
      name: 'Sass/SCSS',
      category: 'Frontend',
      proficiency: 'Advanced',
      percentage: 82,
      experience: '2 years',
      projectCount: 6,
      icon: 'Paintbrush',
      recentProjects: [
        'Theme System',
        'Modular Stylesheets',
        'Design Tokens'
      ],
      learningTimeline: 'Used for complex styling architectures'
    },

    // Backend Systems
    {
      id: 9,
      name: 'Node.js',
      category: 'Backend',
      proficiency: 'Advanced',
      percentage: 85,
      experience: '2.5 years',
      projectCount: 7,
      icon: 'Server',
      recentProjects: [
        'REST API Server',
        'Real-time Chat Backend',
        'File Upload Service'
      ],
      learningTimeline: 'Learned for full-stack JavaScript development'
    },
    {
      id: 10,
      name: 'Python',
      category: 'Backend',
      proficiency: 'Advanced',
      percentage: 88,
      experience: '3 years',
      projectCount: 10,
      icon: 'Code',
      recentProjects: [
        'Data Processing Scripts',
        'Web Scraping Tools',
        'Machine Learning Models'
      ],
      learningTimeline: 'Started in CS 2110, expanded through data science projects'
    },
    {
      id: 11,
      name: 'Express.js',
      category: 'Backend',
      proficiency: 'Advanced',
      percentage: 83,
      experience: '2 years',
      projectCount: 6,
      icon: 'Workflow',
      recentProjects: [
        'API Gateway',
        'Authentication Service',
        'Middleware Pipeline'
      ],
      learningTimeline: 'Natural progression from Node.js learning'
    },
    {
      id: 12,
      name: 'FastAPI',
      category: 'Backend',
      proficiency: 'Intermediate',
      percentage: 75,
      experience: '1 year',
      projectCount: 3,
      icon: 'Rocket',
      recentProjects: [
        'ML Model API',
        'Data Validation Service',
        'Async Task Queue'
      ],
      learningTimeline: 'Adopted for high-performance Python APIs'
    },
    {
      id: 13,
      name: 'GraphQL',
      category: 'Backend',
      proficiency: 'Intermediate',
      percentage: 68,
      experience: '10 months',
      projectCount: 2,
      icon: 'Share2',
      recentProjects: [
        'Unified API Layer',
        'Real-time Subscriptions'
      ],
      learningTimeline: 'Explored for efficient data fetching patterns'
    },
    {
      id: 14,
      name: 'WebSocket',
      category: 'Backend',
      proficiency: 'Intermediate',
      percentage: 72,
      experience: '1.5 years',
      projectCount: 4,
      icon: 'Radio',
      recentProjects: [
        'Live Chat System',
        'Real-time Notifications',
        'Collaborative Editor'
      ],
      learningTimeline: 'Implemented for real-time application features'
    },

    // DevOps & Infrastructure
    {
      id: 15,
      name: 'Docker',
      category: 'DevOps',
      proficiency: 'Advanced',
      percentage: 87,
      experience: '2 years',
      projectCount: 8,
      icon: 'Package',
      recentProjects: [
        'Raspberry Pi NAS',
        'Microservices Architecture',
        'Development Environment'
      ],
      learningTimeline: 'Essential for consistent deployment environments'
    },
    {
      id: 16,
      name: 'AWS',
      category: 'DevOps',
      proficiency: 'Intermediate',
      percentage: 73,
      experience: '1.5 years',
      projectCount: 5,
      icon: 'Cloud',
      recentProjects: [
        'S3 File Storage',
        'Lambda Functions',
        'EC2 Deployment'
      ],
      learningTimeline: 'Cloud computing fundamentals and practical deployment'
    },
    {
      id: 17,
      name: 'Linux',
      category: 'DevOps',
      proficiency: 'Advanced',
      percentage: 85,
      experience: '3 years',
      projectCount: 12,
      icon: 'Terminal',
      recentProjects: [
        'Server Administration',
        'Shell Scripting',
        'System Monitoring'
      ],
      learningTimeline: 'Started with Raspberry Pi projects, expanded to server management'
    },
    {
      id: 18,
      name: 'Nginx',
      category: 'DevOps',
      proficiency: 'Intermediate',
      percentage: 78,
      experience: '1.5 years',
      projectCount: 4,
      icon: 'Globe',
      recentProjects: [
        'Reverse Proxy Setup',
        'Load Balancing',
        'SSL Configuration'
      ],
      learningTimeline: 'Web server configuration for production deployments'
    },
    {
      id: 19,
      name: 'Git',
      category: 'DevOps',
      proficiency: 'Expert',
      percentage: 93,
      experience: '4 years',
      projectCount: 25,
      icon: 'GitBranch',
      recentProjects: [
        'Version Control Workflows',
        'Collaborative Development',
        'CI/CD Integration'
      ],
      learningTimeline: 'Essential tool learned early, mastered through team projects'
    },

    // Hardware Integration
    {
      id: 20,
      name: 'Raspberry Pi',
      category: 'Hardware',
      proficiency: 'Expert',
      percentage: 90,
      experience: '2.5 years',
      projectCount: 6,
      icon: 'Cpu',
      recentProjects: [
        'NAS Server',
        'IoT Hub',
        'Home Automation'
      ],
      learningTimeline: 'Started as hobby, developed into systems integration expertise'
    },
    {
      id: 21,
      name: 'Arduino',
      category: 'Hardware',
      proficiency: 'Advanced',
      percentage: 82,
      experience: '2 years',
      projectCount: 5,
      icon: 'Zap',
      recentProjects: [
        'Sensor Networks',
        'Motor Control',
        'Data Logging'
      ],
      learningTimeline: 'Embedded programming for hardware prototypes'
    },
    {
      id: 22,
      name: 'IoT Protocols',
      category: 'Hardware',
      proficiency: 'Intermediate',
      percentage: 75,
      experience: '1.5 years',
      projectCount: 4,
      icon: 'Wifi',
      recentProjects: [
        'MQTT Communication',
        'Device Networking',
        'Remote Monitoring'
      ],
      learningTimeline: 'Communication protocols for connected devices'
    },
    {
      id: 23,
      name: 'Electronics',
      category: 'Hardware',
      proficiency: 'Intermediate',
      percentage: 70,
      experience: '2 years',
      projectCount: 7,
      icon: 'Zap',
      recentProjects: [
        'Circuit Design',
        'Component Selection',
        'PCB Layout'
      ],
      learningTimeline: 'Hands-on learning through project requirements'
    },

    // Database
    {
      id: 24,
      name: 'PostgreSQL',
      category: 'Database',
      proficiency: 'Advanced',
      percentage: 83,
      experience: '2 years',
      projectCount: 6,
      icon: 'Database',
      recentProjects: [
        'Relational Data Modeling',
        'Query Optimization',
        'Backup Strategies'
      ],
      learningTimeline: 'Preferred database for complex applications'
    },
    {
      id: 25,
      name: 'MongoDB',
      category: 'Database',
      proficiency: 'Intermediate',
      percentage: 76,
      experience: '1.5 years',
      projectCount: 4,
      icon: 'Database',
      recentProjects: [
        'Document Storage',
        'Aggregation Pipelines',
        'Schema Design'
      ],
      learningTimeline: 'NoSQL solution for flexible data structures'
    },
    {
      id: 26,
      name: 'Redis',
      category: 'Database',
      proficiency: 'Intermediate',
      percentage: 72,
      experience: '1 year',
      projectCount: 3,
      icon: 'Zap',
      recentProjects: [
        'Caching Layer',
        'Session Storage',
        'Rate Limiting'
      ],
      learningTimeline: 'In-memory storage for performance optimization'
    },
    {
      id: 27,
      name: 'SQLite',
      category: 'Database',
      proficiency: 'Advanced',
      percentage: 85,
      experience: '3 years',
      projectCount: 8,
      icon: 'Database',
      recentProjects: [
        'Embedded Applications',
        'Local Data Storage',
        'Prototyping'
      ],
      learningTimeline: 'Lightweight database for development and embedded systems'
    },

    // Mobile
    {
      id: 28,
      name: 'React Native',
      category: 'Mobile',
      proficiency: 'Intermediate',
      percentage: 68,
      experience: '10 months',
      projectCount: 2,
      icon: 'Smartphone',
      recentProjects: [
        'Cross-platform App',
        'Native Module Integration'
      ],
      learningTimeline: 'Mobile development using React knowledge'
    },
    {
      id: 29,
      name: 'Flutter',
      category: 'Mobile',
      proficiency: 'Beginner',
      percentage: 45,
      experience: '4 months',
      projectCount: 1,
      icon: 'Smartphone',
      recentProjects: [
        'UI Prototype'
      ],
      learningTimeline: 'Exploring alternative mobile development framework'
    },
    {
      id: 30,
      name: 'PWA',
      category: 'Mobile',
      proficiency: 'Intermediate',
      percentage: 74,
      experience: '1 year',
      projectCount: 3,
      icon: 'Globe',
      recentProjects: [
        'Offline-first App',
        'Service Workers',
        'App Manifest'
      ],
      learningTimeline: 'Web-based mobile experiences with native features'
    }
  ];

  // Mock timeline data
  const timelineData = {
    2021: {
      skillsLearned: 5,
      skills: [
        { name: 'HTML/CSS', proficiency: 'Beginner', icon: 'Layout', context: 'CS 1110 - Introduction to Programming' },
        { name: 'JavaScript', proficiency: 'Beginner', icon: 'Zap', context: 'Web Development Fundamentals' },
        { name: 'Python', proficiency: 'Beginner', icon: 'Code', context: 'CS 2110 - Software Development Methods' },
        { name: 'Git', proficiency: 'Beginner', icon: 'GitBranch', context: 'Version Control Introduction' },
        { name: 'SQLite', proficiency: 'Beginner', icon: 'Database', context: 'Database Concepts' }
      ],
      milestones: [
        'Started Computer Science program',
        'First web development project',
        'Learned programming fundamentals'
      ]
    },
    2022: {
      skillsLearned: 8,
      skills: [
        { name: 'React.js', proficiency: 'Intermediate', icon: 'Code2', context: 'CS 4640 - Programming Languages for Web Applications' },
        { name: 'Node.js', proficiency: 'Beginner', icon: 'Server', context: 'Full-stack Development' },
        { name: 'Linux', proficiency: 'Intermediate', icon: 'Terminal', context: 'CS 2150 - Program and Data Representation' },
        { name: 'Raspberry Pi', proficiency: 'Beginner', icon: 'Cpu', context: 'Personal Hardware Projects' },
        { name: 'Docker', proficiency: 'Beginner', icon: 'Package', context: 'Containerization Learning' },
        { name: 'PostgreSQL', proficiency: 'Beginner', icon: 'Database', context: 'Advanced Database Concepts' },
        { name: 'Tailwind CSS', proficiency: 'Intermediate', icon: 'Palette', context: 'Modern CSS Framework' },
        { name: 'Arduino', proficiency: 'Beginner', icon: 'Zap', context: 'Embedded Systems Exploration' }
      ],
      milestones: [
        'First full-stack web application',
        'Started hardware integration projects',
        'Learned containerization concepts'
      ]
    },
    2023: {
      skillsLearned: 10,
      skills: [
        { name: 'TypeScript', proficiency: 'Intermediate', icon: 'FileCode', context: 'Type-safe Development' },
        { name: 'Next.js', proficiency: 'Intermediate', icon: 'Globe', context: 'Server-side Rendering' },
        { name: 'Express.js', proficiency: 'Intermediate', icon: 'Workflow', context: 'Backend API Development' },
        { name: 'AWS', proficiency: 'Beginner', icon: 'Cloud', context: 'Cloud Computing Fundamentals' },
        { name: 'MongoDB', proficiency: 'Beginner', icon: 'Database', context: 'NoSQL Database Systems' },
        { name: 'IoT Protocols', proficiency: 'Beginner', icon: 'Wifi', context: 'Connected Device Communication' },
        { name: 'Nginx', proficiency: 'Beginner', icon: 'Globe', context: 'Web Server Configuration' },
        { name: 'FastAPI', proficiency: 'Beginner', icon: 'Rocket', context: 'High-performance Python APIs' },
        { name: 'React Native', proficiency: 'Beginner', icon: 'Smartphone', context: 'Mobile Development' },
        { name: 'Redis', proficiency: 'Beginner', icon: 'Zap', context: 'Caching and Performance' }
      ],
      milestones: [
        'Built first production-ready application',
        'Deployed applications to cloud platforms',
        'Started mobile development journey'
      ]
    },
    2024: {
      skillsLearned: 7,
      skills: [
        { name: 'GraphQL', proficiency: 'Intermediate', icon: 'Share2', context: 'Efficient Data Fetching' },
        { name: 'WebSocket', proficiency: 'Intermediate', icon: 'Radio', context: 'Real-time Applications' },
        { name: 'Vue.js', proficiency: 'Intermediate', icon: 'Layers', context: 'Alternative Frontend Framework' },
        { name: 'Sass/SCSS', proficiency: 'Advanced', icon: 'Paintbrush', context: 'Advanced Styling Architecture' },
        { name: 'PWA', proficiency: 'Intermediate', icon: 'Globe', context: 'Progressive Web Applications' },
        { name: 'Electronics', proficiency: 'Intermediate', icon: 'Zap', context: 'Hardware Design Fundamentals' },
        { name: 'Flutter', proficiency: 'Beginner', icon: 'Smartphone', context: 'Cross-platform Mobile Development' }
      ],
      milestones: [
        'Advanced to senior-level proficiency in core technologies',
        'Contributed to open-source projects',
        'Mentored junior developers'
      ]
    }
  };

  const categories = ['All', 'Frontend', 'Backend', 'DevOps', 'Hardware', 'Database', 'Mobile'];

  const handleSkillClick = (skill) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSkill(null);
  };

  const handlePathSelect = (path) => {
    console.log('Selected learning path:', path);
    // Here you could navigate to a detailed learning path page
  };

  const getSkillStats = () => {
    const filteredSkills = selectedCategory === 'All' 
      ? skillsData 
      : skillsData?.filter(skill => skill?.category === selectedCategory);

    const expertSkills = filteredSkills?.filter(skill => skill?.proficiency === 'Expert')?.length;
    const advancedSkills = filteredSkills?.filter(skill => skill?.proficiency === 'Advanced')?.length;
    const totalProjects = filteredSkills?.reduce((sum, skill) => sum + skill?.projectCount, 0);
    const avgProficiency = Math.round(
      filteredSkills?.reduce((sum, skill) => sum + skill?.percentage, 0) / filteredSkills?.length
    );

    return { expertSkills, advancedSkills, totalProjects, avgProficiency, totalSkills: filteredSkills?.length };
  };

  const stats = getSkillStats();

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-brand-primary via-brand-secondary to-trust-builder">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Icon name="Target" size={16} color="white" />
              <span className="text-white text-sm font-medium">Interactive Skills Visualization</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-reveal">
              Technical Skills
              <span className="block text-conversion-accent">Matrix</span>
            </h1>
            
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 text-reveal stagger-1">
              Explore my technical competencies across multiple dimensions including programming languages, 
              frameworks, tools, and methodologies. Each skill is mapped with proficiency levels, 
              project examples, and learning timelines.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-reveal stagger-2">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-white">{stats?.totalSkills}</div>
                <div className="text-white/80 text-sm">Total Skills</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-conversion-accent">{stats?.expertSkills}</div>
                <div className="text-white/80 text-sm">Expert Level</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-white">{stats?.totalProjects}</div>
                <div className="text-white/80 text-sm">Projects Built</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-white">{stats?.avgProficiency}%</div>
                <div className="text-white/80 text-sm">Avg Proficiency</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* View Mode Toggle */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Skills Overview</h2>
              <p className="text-gray-600">Interactive visualization of technical competencies</p>
            </div>
            
            <div className="flex items-center bg-white rounded-2xl border border-gray-200 p-1">
              <button
                onClick={() => setViewMode('cards')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  viewMode === 'cards' ?'bg-brand-primary text-white shadow-sm' :'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon name="LayoutGrid" size={16} />
                <span>Cards</span>
              </button>
              <button
                onClick={() => setViewMode('matrix')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  viewMode === 'matrix' ?'bg-brand-primary text-white shadow-sm' :'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon name="Grid3X3" size={16} />
                <span>Matrix</span>
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* Skills Display */}
          {viewMode === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {(selectedCategory === 'All' ? skillsData : skillsData?.filter(skill => skill?.category === selectedCategory))?.map((skill) => (
                <SkillCard
                  key={skill?.id}
                  skill={skill}
                  onSkillClick={handleSkillClick}
                  isSelected={selectedSkill?.id === skill?.id}
                />
              ))}
            </div>
          ) : (
            <div className="mb-12">
              <SkillsMatrix
                skills={skillsData}
                selectedCategory={selectedCategory}
                onSkillClick={handleSkillClick}
              />
            </div>
          )}

          {/* Timeline Section */}
          <SkillTimeline
            timelineData={timelineData}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
          />

          {/* Learning Path Suggestions */}
          <LearningPathSuggestions
            currentSkills={skillsData}
            onPathSelect={handlePathSelect}
          />
        </div>
      </section>
      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-brand">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-conversion-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="MessageCircle" size={32} color="white" />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Let's Discuss Your Project
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Interested in collaborating or learning more about my technical expertise? 
              I'm always excited to discuss new opportunities and share knowledge with fellow developers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Mail"
                iconPosition="left"
                className="bg-brand-primary hover:bg-brand-primary/90"
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Github"
                iconPosition="left"
                onClick={() => window.open('https://github.com', '_blank')}
              >
                View GitHub
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Skill Detail Modal */}
      <SkillDetailModal
        skill={selectedSkill}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Code2" size={20} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">TechBlog Portfolio</h3>
                  <p className="text-gray-400 text-sm">Building Tomorrow, Documenting Today</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Showcasing technical projects and sharing knowledge with the developer community. 
                Every project tells a story of learning, problem-solving, and innovation.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/homepage-technical-portfolio-showcase" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="/project-deep-dive-raspberry-pi-nas-case-study" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="/interactive-skills-matrix" className="hover:text-white transition-colors">Skills</a></li>
                <li><a href="/technical-knowledge-hub" className="hover:text-white transition-colors">Knowledge Hub</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Email</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resume</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date()?.getFullYear()} TechBlog Portfolio. Built with React and passion for learning.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default InteractiveSkillsMatrix;