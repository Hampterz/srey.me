import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SkillCard = ({ skill, onSkillClick, isSelected }) => {
  const [isHovered, setIsHovered] = useState(false);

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

  const getProficiencyBorder = (level) => {
    switch (level) {
      case 'Expert':
        return 'border-emerald-200';
      case 'Advanced':
        return 'border-blue-200';
      case 'Intermediate':
        return 'border-amber-200';
      case 'Beginner':
        return 'border-red-200';
      default:
        return 'border-gray-200';
    }
  };

  return (
    <div
      className={`relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
        isSelected 
          ? `${getProficiencyBorder(skill?.proficiency)} bg-white shadow-lg scale-105` 
          : 'border-gray-200 bg-white hover:shadow-md hover:scale-102'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSkillClick(skill)}
    >
      {/* Skill Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getProficiencyColor(skill?.proficiency)}`}>
            <Icon name={skill?.icon} size={20} color="white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{skill?.name}</h3>
            <p className="text-sm text-gray-500">{skill?.category}</p>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getProficiencyColor(skill?.proficiency)}`}>
          {skill?.proficiency}
        </div>
      </div>
      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-600">Proficiency</span>
          <span className="text-sm font-medium text-gray-900">{skill?.percentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${getProficiencyColor(skill?.proficiency)}`}
            style={{ width: `${skill?.percentage}%` }}
          ></div>
        </div>
      </div>
      {/* Experience Duration */}
      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
        <div className="flex items-center space-x-1">
          <Icon name="Calendar" size={14} />
          <span>{skill?.experience}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="FolderOpen" size={14} />
          <span>{skill?.projectCount} projects</span>
        </div>
      </div>
      {/* Hover Details */}
      {isHovered && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
          <div className="space-y-2">
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Recent Projects:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {skill?.recentProjects?.map((project, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <span>{project}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Learning Timeline:</h4>
              <p className="text-sm text-gray-600">{skill?.learningTimeline}</p>
            </div>
          </div>
        </div>
      )}
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center">
          <Icon name="Check" size={14} color="white" />
        </div>
      )}
    </div>
  );
};

export default SkillCard;