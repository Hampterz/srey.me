import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LearningPathSuggestions = ({ currentSkills, onPathSelect }) => {
  const [selectedPath, setSelectedPath] = useState(null);

  const learningPaths = [
    {
      id: 'fullstack-web',
      title: 'Full-Stack Web Development',
      description: 'Complete web development journey from frontend to backend',
      difficulty: 'Intermediate',
      duration: '6-8 months',
      icon: 'Globe',
      color: 'blue',
      prerequisites: ['HTML/CSS', 'JavaScript'],
      skills: [
        { name: 'React.js', status: 'completed', order: 1 },
        { name: 'Node.js', status: 'current', order: 2 },
        { name: 'Express.js', status: 'upcoming', order: 3 },
        { name: 'MongoDB', status: 'upcoming', order: 4 },
        { name: 'REST APIs', status: 'upcoming', order: 5 },
        { name: 'Authentication', status: 'upcoming', order: 6 }
      ],
      projects: [
        'Personal Portfolio Website',
        'Task Management App',
        'E-commerce Platform',
        'Real-time Chat Application'
      ]
    },
    {
      id: 'devops-cloud',
      title: 'DevOps & Cloud Infrastructure',
      description: 'Master deployment, scaling, and infrastructure management',
      difficulty: 'Advanced',
      duration: '4-6 months',
      icon: 'Cloud',
      color: 'purple',
      prerequisites: ['Linux', 'Basic Networking'],
      skills: [
        { name: 'Docker', status: 'completed', order: 1 },
        { name: 'Kubernetes', status: 'current', order: 2 },
        { name: 'AWS Services', status: 'upcoming', order: 3 },
        { name: 'CI/CD Pipelines', status: 'upcoming', order: 4 },
        { name: 'Infrastructure as Code', status: 'upcoming', order: 5 },
        { name: 'Monitoring & Logging', status: 'upcoming', order: 6 }
      ],
      projects: [
        'Containerized Microservices',
        'Auto-scaling Web App',
        'Multi-environment Deployment',
        'Infrastructure Monitoring Dashboard'
      ]
    },
    {
      id: 'iot-hardware',
      title: 'IoT & Hardware Integration',
      description: 'Build connected devices and embedded systems',
      difficulty: 'Intermediate',
      duration: '5-7 months',
      icon: 'Cpu',
      color: 'orange',
      prerequisites: ['Python', 'Basic Electronics'],
      skills: [
        { name: 'Raspberry Pi', status: 'completed', order: 1 },
        { name: 'Arduino', status: 'completed', order: 2 },
        { name: 'MQTT Protocol', status: 'current', order: 3 },
        { name: 'Sensor Integration', status: 'upcoming', order: 4 },
        { name: 'Edge Computing', status: 'upcoming', order: 5 },
        { name: 'IoT Security', status: 'upcoming', order: 6 }
      ],
      projects: [
        'Smart Home Automation',
        'Environmental Monitoring System',
        'Industrial IoT Dashboard',
        'Wearable Health Tracker'
      ]
    },
    {
      id: 'data-science',
      title: 'Data Science & Analytics',
      description: 'Extract insights from data using modern tools and techniques',
      difficulty: 'Advanced',
      duration: '8-10 months',
      icon: 'BarChart3',
      color: 'green',
      prerequisites: ['Python', 'Statistics', 'SQL'],
      skills: [
        { name: 'Pandas', status: 'current', order: 1 },
        { name: 'NumPy', status: 'current', order: 2 },
        { name: 'Matplotlib', status: 'upcoming', order: 3 },
        { name: 'Scikit-learn', status: 'upcoming', order: 4 },
        { name: 'TensorFlow', status: 'upcoming', order: 5 },
        { name: 'Data Visualization', status: 'upcoming', order: 6 }
      ],
      projects: [
        'Predictive Analytics Dashboard',
        'Machine Learning Model',
        'Data Pipeline Automation',
        'Business Intelligence Report'
      ]
    }
  ];

  const getPathColor = (color, variant = 'bg') => {
    const colors = {
      blue: {
        bg: 'bg-blue-500',
        light: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200'
      },
      purple: {
        bg: 'bg-purple-500',
        light: 'bg-purple-50',
        text: 'text-purple-700',
        border: 'border-purple-200'
      },
      orange: {
        bg: 'bg-orange-500',
        light: 'bg-orange-50',
        text: 'text-orange-700',
        border: 'border-orange-200'
      },
      green: {
        bg: 'bg-green-500',
        light: 'bg-green-50',
        text: 'text-green-700',
        border: 'border-green-200'
      }
    };
    return colors?.[color]?.[variant];
  };

  const getSkillStatus = (status) => {
    switch (status) {
      case 'completed':
        return { color: 'bg-emerald-500', icon: 'Check' };
      case 'current':
        return { color: 'bg-blue-500', icon: 'Play' };
      case 'upcoming':
        return { color: 'bg-gray-300', icon: 'Clock' };
      default:
        return { color: 'bg-gray-300', icon: 'Circle' };
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-trust-builder to-brand-secondary rounded-lg flex items-center justify-center">
          <Icon name="Route" size={20} color="white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Suggested Learning Paths</h3>
          <p className="text-sm text-gray-600">Structured progression routes based on your current skills</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {learningPaths?.map((path) => (
          <div
            key={path?.id}
            className={`border-2 rounded-xl p-6 transition-all duration-300 cursor-pointer ${
              selectedPath === path?.id
                ? `${getPathColor(path?.color, 'border')} bg-white shadow-lg`
                : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
            }`}
            onClick={() => setSelectedPath(selectedPath === path?.id ? null : path?.id)}
          >
            {/* Path Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getPathColor(path?.color, 'bg')}`}>
                  <Icon name={path?.icon} size={24} color="white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{path?.title}</h4>
                  <p className="text-sm text-gray-600">{path?.description}</p>
                </div>
              </div>
              <Icon 
                name={selectedPath === path?.id ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-gray-400" 
              />
            </div>

            {/* Path Metadata */}
            <div className="flex items-center space-x-4 mb-4">
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPathColor(path?.color, 'light')} ${getPathColor(path?.color, 'text')}`}>
                {path?.difficulty}
              </div>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Icon name="Clock" size={14} />
                <span>{path?.duration}</span>
              </div>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Icon name="Target" size={14} />
                <span>{path?.skills?.length} skills</span>
              </div>
            </div>

            {/* Prerequisites */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Prerequisites:</p>
              <div className="flex flex-wrap gap-2">
                {path?.prerequisites?.map((prereq, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                    {prereq}
                  </span>
                ))}
              </div>
            </div>

            {/* Expanded Details */}
            {selectedPath === path?.id && (
              <div className="space-y-4 border-t border-gray-200 pt-4">
                {/* Skills Progress */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">Learning Progression</h5>
                  <div className="space-y-2">
                    {path?.skills?.map((skill, index) => {
                      const status = getSkillStatus(skill?.status);
                      return (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium text-gray-500 w-4">
                              {skill?.order}
                            </span>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${status?.color}`}>
                              <Icon name={status?.icon} size={12} color="white" />
                            </div>
                          </div>
                          <span className={`text-sm ${
                            skill?.status === 'completed' ? 'text-gray-900 font-medium' :
                            skill?.status === 'current'? 'text-blue-700 font-medium' : 'text-gray-600'
                          }`}>
                            {skill?.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sample Projects */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">Sample Projects</h5>
                  <div className="grid grid-cols-1 gap-2">
                    {path?.projects?.map((project, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <span>{project}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Button
                    variant="default"
                    size="sm"
                    iconName="ArrowRight"
                    iconPosition="right"
                    onClick={() => onPathSelect(path)}
                    className={`${getPathColor(path?.color, 'bg')} hover:opacity-90`}
                  >
                    Start Learning Path
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningPathSuggestions;