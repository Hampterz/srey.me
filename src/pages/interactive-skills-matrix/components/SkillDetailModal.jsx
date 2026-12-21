import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SkillDetailModal = ({ skill, isOpen, onClose }) => {
  if (!isOpen || !skill) return null;

  const getProficiencyColor = (level) => {
    switch (level) {
      case 'Expert':
        return 'bg-emerald-500';
      case 'Advanced':
        return 'bg-blue-500';
      case 'Intermediate':
        return 'bg-amber-500';
      case 'Beginner':
        return 'bg-red-400';
      default:
        return 'bg-gray-400';
    }
  };

  const mockProjectDetails = {
    'React.js': [
      {
        name: 'TechBlog Portfolio',
        description: 'Interactive portfolio showcasing technical projects with dynamic components',
        technologies: ['React 18', 'Tailwind CSS', 'Framer Motion'],
        link: '/homepage-technical-portfolio-showcase',
        status: 'Live'
      },
      {
        name: 'Task Management Dashboard',
        description: 'Real-time collaborative task management with drag-and-drop functionality',
        technologies: ['React', 'Redux Toolkit', 'React DnD'],
        link: '#',
        status: 'In Development'
      }
    ],
    'Node.js': [
      {
        name: 'API Gateway Service',
        description: 'Microservices architecture with authentication and rate limiting',
        technologies: ['Node.js', 'Express', 'JWT', 'Redis'],
        link: '#',
        status: 'Completed'
      }
    ],
    'Docker': [
      {
        name: 'Raspberry Pi NAS',
        description: 'Containerized network-attached storage solution with web interface',
        technologies: ['Docker', 'Docker Compose', 'Nginx'],
        link: '/project-deep-dive-raspberry-pi-nas-case-study',
        status: 'Live'
      }
    ]
  };

  const mockLearningResources = {
    'React.js': [
      { title: 'React Official Documentation', type: 'Documentation', url: '#' },
      { title: 'Advanced React Patterns', type: 'Course', url: '#' },
      { title: 'React Performance Optimization', type: 'Article', url: '#' }
    ],
    'Node.js': [
      { title: 'Node.js Best Practices', type: 'Guide', url: '#' },
      { title: 'Building RESTful APIs', type: 'Tutorial', url: '#' },
      { title: 'Node.js Security Checklist', type: 'Checklist', url: '#' }
    ],
    'Docker': [
      { title: 'Docker Fundamentals', type: 'Course', url: '#' },
      { title: 'Container Orchestration', type: 'Workshop', url: '#' },
      { title: 'Docker Security Best Practices', type: 'Guide', url: '#' }
    ]
  };

  const projects = mockProjectDetails?.[skill?.name] || [];
  const resources = mockLearningResources?.[skill?.name] || [];

  const getResourceIcon = (type) => {
    switch (type) {
      case 'Documentation':
        return 'FileText';
      case 'Course':
        return 'GraduationCap';
      case 'Tutorial':
        return 'PlayCircle';
      case 'Article':
        return 'BookOpen';
      case 'Guide':
        return 'Map';
      case 'Workshop':
        return 'Users';
      case 'Checklist':
        return 'CheckSquare';
      default:
        return 'Link';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getProficiencyColor(skill?.proficiency)}`}>
              <Icon name={skill?.icon} size={24} color="white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{skill?.name}</h2>
              <div className="flex items-center space-x-4 mt-1">
                <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getProficiencyColor(skill?.proficiency)}`}>
                  {skill?.proficiency}
                </span>
                <span className="text-sm text-gray-600">{skill?.category}</span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <Icon name="X" size={24} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Skill Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="TrendingUp" size={16} className="text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Proficiency</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">{skill?.percentage}%</span>
                  <span className="text-sm text-gray-600">{skill?.proficiency}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getProficiencyColor(skill?.proficiency)}`}
                    style={{ width: `${skill?.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Calendar" size={16} className="text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Experience</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{skill?.experience}</div>
              <div className="text-sm text-gray-600">{skill?.learningTimeline}</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="FolderOpen" size={16} className="text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Projects</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{skill?.projectCount}</div>
              <div className="text-sm text-gray-600">Completed projects</div>
            </div>
          </div>

          {/* Recent Projects */}
          {projects?.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Projects</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects?.map((project, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{project?.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        project?.status === 'Live' ? 'bg-emerald-100 text-emerald-700' :
                        project?.status === 'Completed'? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {project?.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{project?.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project?.technologies?.map((tech, techIndex) => (
                        <span key={techIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project?.link !== '#' && (
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="ExternalLink"
                        iconPosition="right"
                        onClick={() => window.open(project?.link, '_blank')}
                      >
                        View Project
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Learning Resources */}
          {resources?.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {resources?.map((resource, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                      <Icon name={getResourceIcon(resource?.type)} size={16} color="white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{resource?.title}</p>
                      <p className="text-xs text-gray-600">{resource?.type}</p>
                    </div>
                    <Icon name="ExternalLink" size={14} className="text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Course Correlation */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Academic Context</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Icon name="GraduationCap" size={16} color="white" />
                </div>
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Course Correlation</h4>
                  <p className="text-sm text-blue-800 mb-3">
                    This skill was developed through practical application of concepts from:
                  </p>
                  <ul className="space-y-1 text-sm text-blue-700">
                    <li className="flex items-center space-x-2">
                      <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                      <span>CS 4640 - Programming Languages for Web Applications</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                      <span>CS 3240 - Advanced Software Development Techniques</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                      <span>Independent Study - Modern Frontend Frameworks</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetailModal;