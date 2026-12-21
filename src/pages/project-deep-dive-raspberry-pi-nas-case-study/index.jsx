import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectOverviewCard from './components/ProjectOverviewCard';
import StepWalkthrough from './components/StepWalkthrough';
import CodeBlock from './components/CodeBlock';
import HardwareGallery from './components/HardwareGallery';
import LessonsLearned from './components/LessonsLearned';
import TroubleshootingGuide from './components/TroubleshootingGuide';
import PerformanceMetrics from './components/PerformanceMetrics';
import ResourcesSection from './components/ResourcesSection';
import GitHubIntegration from './components/GitHubIntegration';

const ProjectDeepDive = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mock data for project overview
  const projectOverview = [
    {
      title: "Project Duration",
      value: "3 Weeks",
      icon: "Clock",
      description: "From initial planning to final deployment and optimization",
      color: "brand-primary"
    },
    {
      title: "Technologies Used",
      value: "8+",
      icon: "Cpu",
      description: "Raspberry Pi OS, Samba, Docker, Python, and more",
      color: "brand-secondary"
    },
    {
      title: "Storage Capacity",
      value: "4TB",
      icon: "HardDrive",
      description: "RAID 1 configuration with automatic backup capabilities",
      color: "success"
    },
    {
      title: "Cost Savings",
      value: "75%",
      icon: "DollarSign",
      description: "Compared to commercial NAS solutions with similar features",
      color: "warning"
    }
  ];

  // Mock data for step-by-step walkthrough
  const buildSteps = [
    {
      title: "Hardware Assembly & Initial Setup",
      duration: "Day 1-2",
      description: "Setting up the Raspberry Pi 4, connecting storage drives, and preparing the hardware foundation for the NAS build.",
      commands: `# Update system packages
sudo apt update && sudo apt upgrade -y

# Install essential packages
sudo apt install -y git vim htop tree

# Check connected storage devices
lsblk
fdisk -l`,
      keyPoints: [
        "Raspberry Pi 4 with 8GB RAM for optimal performance",
        "Two 2TB WD Red drives for RAID 1 configuration",
        "Proper cooling solution to prevent thermal throttling",
        "Quality power supply to ensure stable operation"
      ]
    },
    {
      title: "Storage Configuration & RAID Setup",
      duration: "Day 3-4",
      description: "Configuring RAID 1 for data redundancy, setting up file systems, and optimizing storage performance.",
      commands: `# Install mdadm for RAID management
sudo apt install -y mdadm

# Create RAID 1 array
sudo mdadm --create --verbose /dev/md0 --level=1 --raid-devices=2 /dev/sda1 /dev/sdb1

# Format with ext4 filesystem
sudo mkfs.ext4 /dev/md0

# Create mount point and configure fstab
sudo mkdir /mnt/nas
echo '/dev/md0 /mnt/nas ext4 defaults,nofail 0 2' | sudo tee -a /etc/fstab`,
      keyPoints: [
        "RAID 1 provides data redundancy and fault tolerance",
        "ext4 filesystem chosen for reliability and performance",
        "Automatic mounting configured for system reboots",
        "Regular RAID health monitoring implemented"
      ]
    },
    {
      title: "Samba File Sharing Setup",
      duration: "Day 5-7",
      description: "Installing and configuring Samba for cross-platform file sharing, setting up user accounts and permissions.",
      commands: `# Install Samba server
sudo apt install -y samba samba-common-bin

# Create Samba user
sudo smbpasswd -a pi

# Configure shared directories
sudo mkdir -p /mnt/nas/{documents,media,backups}
sudo chown -R pi:pi /mnt/nas/
sudo chmod -R 755 /mnt/nas/`,
      keyPoints: [
        "Cross-platform compatibility with Windows, macOS, and Linux",
        "Secure user authentication and access control",
        "Organized directory structure for different content types",
        "Optimized Samba configuration for performance"
      ]
    },
    {
      title: "Network Configuration & Security",
      duration: "Day 8-10",
      description: "Setting up static IP, configuring firewall rules, and implementing security best practices.",
      commands: `# Configure static IP
sudo nano /etc/dhcpcd.conf

# Add firewall rules
sudo ufw allow ssh
sudo ufw allow samba
sudo ufw enable

# Setup fail2ban for security
sudo apt install -y fail2ban
sudo systemctl enable fail2ban`,
      keyPoints: [
        "Static IP ensures consistent network access",
        "UFW firewall configured for essential services only",
        "Fail2ban protects against brute force attacks",
        "SSH key authentication for secure remote access"
      ]
    },
    {
      title: "Monitoring & Automation Setup",
      duration: "Day 11-14",
      description: "Implementing system monitoring, automated backups, and performance optimization scripts.",
      commands: `# Install monitoring tools
sudo apt install -y htop iotop nethogs

# Setup automated backup script
#!/bin/bash
rsync -av --delete /mnt/nas/documents/ /mnt/nas/backups/documents/
rsync -av --delete /mnt/nas/media/ /mnt/nas/backups/media/

# Add to crontab for daily execution
0 2 * * * /home/pi/scripts/backup.sh`,
      keyPoints: [
        "Real-time system resource monitoring",
        "Automated daily backups with rsync",
        "Temperature monitoring and alerting",
        "Performance optimization and tuning"
      ]
    },
    {
      title: "Testing & Optimization",
      duration: "Day 15-21",
      description: "Comprehensive testing of all features, performance benchmarking, and final optimizations.",
      commands: `# Test file transfer speeds
dd if=/dev/zero of=/mnt/nas/test.img bs=1M count=1000

# Monitor system performance
iostat -x 1
sar -u 1

# Test RAID functionality
sudo mdadm --detail /dev/md0`,
      keyPoints: [
        "Achieved 110+ MB/s transfer speeds over Gigabit Ethernet",
        "RAID 1 redundancy tested with simulated drive failure",
        "24/7 uptime achieved with proper cooling and power management",
        "All features tested across multiple client devices"
      ]
    }
  ];

  // Mock data for hardware gallery
  const hardwareImages = [
    {
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      alt: "Raspberry Pi 4 Setup",
      title: "Initial Hardware Assembly",
      description: "Raspberry Pi 4 with heat sinks and cooling fan installed"
    },
    {
      src: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&h=600&fit=crop",
      alt: "Storage Drives",
      title: "WD Red 2TB Drives",
      description: "Two Western Digital Red drives configured in RAID 1"
    },
    {
      src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop",
      alt: "Cable Management",
      title: "Clean Cable Management",
      description: "Organized cables and connections for optimal airflow"
    },
    {
      src: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&h=600&fit=crop",
      alt: "Final Setup",
      title: "Completed NAS Build",
      description: "Final assembled NAS with all components properly connected"
    },
    {
      src: "https://images.unsplash.com/photo-1551808525-51a94da548ce?w=800&h=600&fit=crop",
      alt: "Network Setup",
      title: "Network Configuration",
      description: "Ethernet connection and network indicator LEDs"
    },
    {
      src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=600&fit=crop",
      alt: "Monitoring Dashboard",
      title: "System Monitoring",
      description: "Real-time performance monitoring dashboard"
    }
  ];

  // Mock data for lessons learned
  const lessonsLearned = [
    {
      type: "challenge",
      title: "Initial RAID Configuration Issues",
      description: "Encountered difficulties with RAID 1 setup due to drive partitioning conflicts and mdadm configuration errors.",
      details: [
        "Drives had existing partitions that interfered with RAID creation",
        "mdadm.conf file required manual configuration for persistent naming",
        "Boot process failed to recognize RAID array on first attempt"
      ],
      impact: "Learned the importance of proper drive preparation and RAID configuration validation before proceeding with filesystem creation."
    },
    {
      type: "solution",
      title: "Optimized Samba Performance",
      description: "Discovered significant performance improvements through Samba configuration tuning and network optimization.",
      details: [
        "Increased socket options and buffer sizes in smb.conf",
        "Enabled SMB3 protocol for better security and performance",
        "Configured proper file permissions and ownership"
      ],
      impact: "Achieved 40% improvement in file transfer speeds, reaching 110+ MB/s over Gigabit Ethernet."
    },
    {
      type: "skill",
      title: "Linux System Administration",
      description: "Developed comprehensive skills in Linux system administration, networking, and storage management.",
      details: [
        "Advanced understanding of systemd service management",
        "Network configuration and firewall setup expertise",
        "Storage management with LVM and RAID technologies"
      ],
      impact: "Gained practical experience that directly applies to enterprise Linux environments and DevOps practices."
    },
    {
      type: "challenge",
      title: "Temperature Management",
      description: "Raspberry Pi 4 experienced thermal throttling under heavy load, affecting performance and stability.",
      details: [
        "CPU temperatures reached 85°C during intensive file operations",
        "Stock cooling was insufficient for continuous operation",
        "Needed to implement active cooling solution"
      ],
      impact: "Learned the critical importance of thermal management in embedded systems and implemented proper cooling solutions."
    },
    {
      type: "solution",
      title: "Automated Monitoring System",
      description: "Implemented comprehensive monitoring and alerting system for proactive maintenance and issue detection.",
      details: [
        "Created Python scripts for temperature and performance monitoring",
        "Set up email alerts for critical system events",
        "Implemented log rotation and system health checks"
      ],
      impact: "Achieved 99.8% uptime with proactive issue detection and automated maintenance routines."
    }
  ];

  // Mock data for troubleshooting guide
  const troubleshootingIssues = [
    {
      problem: "RAID Array Not Mounting on Boot",
      description: "The RAID 1 array fails to mount automatically during system startup, requiring manual intervention.",
      solution: "Update /etc/mdadm/mdadm.conf with proper array configuration and ensure fstab entries are correct.",
      commands: `# Update mdadm configuration
sudo mdadm --detail --scan | sudo tee -a /etc/mdadm/mdadm.conf

# Update initramfs
sudo update-initramfs -u

# Verify fstab entry
cat /etc/fstab | grep md0`,
      prevention: "Always run 'sudo update-initramfs -u' after modifying RAID configuration to ensure proper boot sequence.",
      severity: "high",
      tags: ["raid", "boot", "mounting", "mdadm"]
    },
    {
      problem: "Slow File Transfer Speeds",
      description: "File transfers over the network are significantly slower than expected, not utilizing full Gigabit capacity.",
      solution: "Optimize Samba configuration with proper socket options and enable SMB3 protocol for better performance.",
      commands: `# Edit Samba configuration
sudo nano /etc/samba/smb.conf

# Add these lines to [global] section:
socket options = TCP_NODELAY IPTOS_LOWDELAY SO_RCVBUF=131072 SO_SNDBUF=131072
min protocol = SMB3
max protocol = SMB3

# Restart Samba service
sudo systemctl restart smbd`,
      prevention: "Regularly monitor network performance and keep Samba configuration optimized for your specific use case.",
      severity: "medium",
      tags: ["performance", "samba", "network", "optimization"]
    },
    {
      problem: "High CPU Temperature",
      description: "Raspberry Pi CPU temperature exceeds 80°C during heavy operations, causing thermal throttling.",
      solution: "Install active cooling solution and monitor temperature with automated alerts.",
      commands: `# Check current temperature
vcgencmd measure_temp

# Install temperature monitoring script
#!/bin/bash
TEMP=$(vcgencmd measure_temp | cut -d= -f2 | cut -d\\' -f1)
if (( $(echo "$TEMP > 75" | bc -l) )); then
    echo "High temperature alert: $TEMP°C"
fi`,
      prevention: "Ensure proper ventilation, install heat sinks and cooling fans, and monitor temperature regularly.",
      severity: "high",
      tags: ["temperature", "cooling", "hardware", "monitoring"]
    },
    {
      problem: "Permission Denied Errors",
      description: "Users cannot access shared folders or receive permission denied errors when trying to write files.",
      solution: "Correct file permissions and Samba user configuration to ensure proper access control.",
      commands: `# Fix directory permissions
sudo chown -R pi:pi /mnt/nas/
sudo chmod -R 755 /mnt/nas/

# Reset Samba password
sudo smbpasswd -a pi

# Restart Samba services
sudo systemctl restart smbd nmbd`,
      prevention: "Maintain consistent user and group ownership across shared directories and regularly audit permissions.",
      severity: "medium",
      tags: ["permissions", "samba", "access", "users"]
    },
    {
      problem: "Network Connectivity Issues",
      description: "NAS becomes unreachable on the network intermittently, requiring manual reconnection.",
      solution: "Configure static IP address and ensure network interface stability with proper configuration.",
      commands: `# Configure static IP in dhcpcd.conf
sudo nano /etc/dhcpcd.conf

# Add these lines:
interface eth0
static ip_address=192.168.1.100/24
static routers=192.168.1.1
static domain_name_servers=8.8.8.8 8.8.4.4

# Restart networking
sudo systemctl restart dhcpcd`,
      prevention: "Use static IP configuration and monitor network interface status with automated health checks.",
      severity: "medium",
      tags: ["network", "connectivity", "static-ip", "dhcp"]
    }
  ];

  // Mock data for performance metrics
  const performanceMetrics = {
    keyStats: [
      {
        icon: "Zap",
        value: "112 MB/s",
        label: "Max Transfer Speed",
        trend: "up",
        change: "+15% vs baseline"
      },
      {
        icon: "HardDrive",
        value: "3.8 TB",
        label: "Available Storage",
        trend: "stable",
        change: "95% capacity"
      },
      {
        icon: "Cpu",
        value: "23%",
        label: "Avg CPU Usage",
        trend: "down",
        change: "-8% optimized"
      },
      {
        icon: "Thermometer",
        value: "58°C",
        label: "Operating Temp",
        trend: "stable",
        change: "Within limits"
      }
    ],
    transferSpeed: [
      { time: "00:00", speed: 95 },
      { time: "04:00", speed: 102 },
      { time: "08:00", speed: 108 },
      { time: "12:00", speed: 112 },
      { time: "16:00", speed: 110 },
      { time: "20:00", speed: 106 },
      { time: "24:00", speed: 98 }
    ],
    storageUsage: [
      { name: "Documents", value: 1.2 },
      { name: "Media", value: 2.1 },
      { name: "Backups", value: 0.8 },
      { name: "System", value: 0.3 },
      { name: "Free", value: 1.6 }
    ],
    systemUsage: [
      { resource: "CPU", usage: 23 },
      { resource: "Memory", usage: 45 },
      { resource: "Storage I/O", usage: 67 },
      { resource: "Network", usage: 34 }
    ],
    uptime: {
      current: "45 days, 12 hours",
      monthly: "99.8%",
      reliability: "Excellent"
    },
    temperature: {
      cpu: "58",
      storage: "42",
      status: "Normal"
    }
  };

  // Mock data for resources
  const resources = [
    {
      title: "Configuration Files",
      description: "Ready-to-use configuration files and scripts",
      icon: "FileText",
      items: [
        {
          name: "Samba Configuration",
          description: "Optimized smb.conf file with performance tuning",
          type: "download",
          size: "2.3 KB",
          url: "#",
          features: ["Cross-platform compatibility", "Security optimized", "Performance tuned"]
        },
        {
          name: "System Setup Script",
          description: "Automated installation and configuration script",
          type: "download",
          size: "5.7 KB",
          url: "#",
          features: ["One-click setup", "Error handling", "Progress tracking"]
        },
        {
          name: "Monitoring Scripts",
          description: "Python scripts for system monitoring and alerts",
          type: "download",
          size: "12.4 KB",
          url: "#",
          features: ["Temperature monitoring", "Email alerts", "Performance tracking"]
        }
      ]
    },
    {
      title: "Hardware & Parts",
      description: "Complete parts list and purchasing guide",
      icon: "ShoppingCart",
      items: [
        {
          name: "Complete Parts List",
          description: "Detailed list of all components with specifications",
          type: "documentation",
          url: "#",
          features: ["Cost breakdown", "Alternative options", "Vendor recommendations"]
        },
        {
          name: "Assembly Guide",
          description: "Step-by-step hardware assembly instructions",
          type: "documentation",
          url: "#",
          features: ["Photo illustrations", "Safety guidelines", "Troubleshooting tips"]
        },
        {
          name: "3D Printable Case",
          description: "Custom case design files for 3D printing",
          type: "download",
          size: "15.2 MB",
          url: "#",
          isNew: true,
          features: ["Optimal cooling", "Easy access", "Professional look"]
        }
      ]
    },
    {
      title: "Learning Resources",
      description: "Additional tutorials and documentation",
      icon: "BookOpen",
      items: [
        {
          name: "Video Walkthrough",
          description: "Complete build process recorded in 4K quality",
          type: "video",
          url: "#",
          features: ["4K quality", "Detailed explanations", "Troubleshooting tips"]
        },
        {
          name: "Advanced Configuration",
          description: "Docker containers and additional services setup",
          type: "documentation",
          url: "#",
          features: ["Docker integration", "Service management", "Security hardening"]
        },
        {
          name: "Performance Tuning Guide",
          description: "Optimize your NAS for maximum performance",
          type: "documentation",
          url: "#",
          features: ["Benchmarking tools", "Optimization techniques", "Monitoring setup"]
        }
      ]
    }
  ];

  // Mock data for GitHub integration
  const githubData = {
    url: "https://github.com/username/raspberry-pi-nas",
    stats: {
      stars: 247,
      forks: 89,
      commits: 156,
      contributors: 12
    },
    recentCommits: [
      {
        message: "Add automated backup script with email notifications",
        author: "john-doe",
        date: "2 days ago",
        hash: "a1b2c3d"
      },
      {
        message: "Update Samba configuration for better performance",
        author: "jane-smith",
        date: "5 days ago",
        hash: "e4f5g6h"
      },
      {
        message: "Fix RAID monitoring script temperature alerts",
        author: "mike-wilson",
        date: "1 week ago",
        hash: "i7j8k9l"
      },
      {
        message: "Add Docker container support documentation",
        author: "sarah-jones",
        date: "2 weeks ago",
        hash: "m0n1o2p"
      }
    ]
  };

  const navigationSections = [
    { id: 'overview', label: 'Overview', icon: 'Home' },
    { id: 'walkthrough', label: 'Build Process', icon: 'List' },
    { id: 'code', label: 'Configuration', icon: 'Code' },
    { id: 'hardware', label: 'Hardware', icon: 'Cpu' },
    { id: 'lessons', label: 'Lessons Learned', icon: 'BookOpen' },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: 'AlertTriangle' },
    { id: 'performance', label: 'Performance', icon: 'BarChart3' },
    { id: 'resources', label: 'Resources', icon: 'Download' },
    { id: 'github', label: 'GitHub', icon: 'Github' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element?.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Icon name="CheckCircle2" size={16} />
              <span>Project Completed</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-reveal">
              Raspberry Pi NAS
              <span className="block text-brand-primary">Case Study</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed text-reveal stagger-1">
              A comprehensive deep-dive into building a production-ready Network Attached Storage solution using Raspberry Pi 4, 
              featuring RAID 1 configuration, automated monitoring, and enterprise-grade performance optimization.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8 text-reveal stagger-2">
              <Button
                variant="default"
                size="lg"
                iconName="Play"
                iconPosition="left"
                onClick={() => scrollToSection('walkthrough')}
                className="bg-brand-primary hover:bg-brand-primary/90"
              >
                Start Walkthrough
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Github"
                iconPosition="left"
                onClick={() => window.open(githubData?.url, '_blank')}
              >
                View Source Code
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Sticky Navigation */}
      <nav className={`sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-300 ${
        isScrolled ? 'shadow-brand' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center space-x-1 py-4 overflow-x-auto">
            {navigationSections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => scrollToSection(section?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeSection === section?.id
                    ? 'bg-brand-primary text-white shadow-brand'
                    : 'text-text-secondary hover:text-brand-primary hover:bg-surface'
                }`}
              >
                <Icon name={section?.icon} size={16} />
                <span>{section?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12 space-y-16">
        
        {/* Project Overview */}
        <section id="overview" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Project Overview</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Key metrics and achievements from this comprehensive NAS build project
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectOverview?.map((item, index) => (
              <ProjectOverviewCard
                key={index}
                title={item?.title}
                value={item?.value}
                icon={item?.icon}
                description={item?.description}
                color={item?.color}
              />
            ))}
          </div>
        </section>

        {/* Step-by-Step Walkthrough */}
        <section id="walkthrough" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Build Process Walkthrough</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Follow the complete journey from hardware assembly to final deployment with detailed explanations and code examples
            </p>
          </div>
          <StepWalkthrough steps={buildSteps} />
        </section>

        {/* Configuration Files */}
        <section id="code" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Configuration Files</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Production-ready configuration files with detailed explanations and optimization notes
            </p>
          </div>
          <div className="space-y-8">
            <CodeBlock
              title="Optimized Samba Configuration"
              language="ini"
              filename="/etc/samba/smb.conf"
              code={`[global]
   workgroup = WORKGROUP
   server string = Raspberry Pi NAS
   netbios name = RASPINAS
   security = user
   map to guest = bad user
   dns proxy = no
   
   # Performance optimizations
   socket options = TCP_NODELAY IPTOS_LOWDELAY SO_RCVBUF=131072 SO_SNDBUF=131072
   read raw = yes
   write raw = yes
   max xmit = 65535
   dead time = 15
   getwd cache = yes
   
   # SMB3 for better security and performance
   min protocol = SMB3
   max protocol = SMB3
   
   # Logging
   log file = /var/log/samba/log.%m
   max log size = 1000
   log level = 1

[documents]
   comment = Documents Share
   path = /mnt/nas/documents
   browseable = yes
   read only = no
   guest ok = no
   create mask = 0644
   directory mask = 0755
   valid users = pi

[media]
   comment = Media Files
   path = /mnt/nas/media
   browseable = yes
   read only = no
   guest ok = no
   create mask = 0644
   directory mask = 0755
   valid users = pi

[backups]
   comment = Backup Storage
   path = /mnt/nas/backups
   browseable = yes
   read only = no
   guest ok = no
   create mask = 0600
   directory mask = 0700
   valid users = pi`}
            />
            
            <CodeBlock
              title="RAID Monitoring Script"
              language="python"
              filename="/home/pi/scripts/raid_monitor.py"
              code={`#!/usr/bin/env python3
"""
RAID Health Monitoring Script
Monitors RAID array status and sends alerts for any issues
"""

import subprocess
import smtplib
import json
import time
from email.mime.text import MIMEText
from datetime import datetime

class RAIDMonitor:
    def __init__(self, config_file='/home/pi/config/raid_monitor.json'):
        with open(config_file, 'r') as f:
            self.config = json.load(f)
        
    def check_raid_status(self):
        """Check RAID array status using mdadm"""
        try:
            result = subprocess.run(['mdadm', '--detail', '/dev/md0'], 
                                  capture_output=True, text=True)
            
            if result.returncode != 0:
                return {'status': 'error', 'message': 'RAID array not found'}
            
            output = result.stdout
            
            # Parse mdadm output
            status = {
                'array_status': 'unknown',
                'active_devices': 0,
                'working_devices': 0,
                'failed_devices': 0,
                'spare_devices': 0
            }
            
            for line in output.split('\\n'):
                if 'State :' in line:
                    status['array_status'] = line.split(':')[1].strip()
                elif 'Active Devices :' in line:
                    status['active_devices'] = int(line.split(':')[1].strip())
                elif 'Working Devices :' in line:
                    status['working_devices'] = int(line.split(':')[1].strip())
                elif 'Failed Devices :' in line:
                    status['failed_devices'] = int(line.split(':')[1].strip())
                elif 'Spare Devices :' in line:
                    status['spare_devices'] = int(line.split(':')[1].strip())
            
            return status
            
        except Exception as e:
            return {'status': 'error', 'message': str(e)}
    
    def send_alert(self, subject, message):
        """Send email alert"""
        try:
            msg = MIMEText(message)
            msg['Subject'] = f"[RAID Alert] {subject}"
            msg['From'] = self.config['email']['from']
            msg['To'] = self.config['email']['to']
            
            with smtplib.SMTP(self.config['email']['smtp_server'], 
                            self.config['email']['smtp_port']) as server:
                server.starttls()
                server.login(self.config['email']['username'], 
                           self.config['email']['password'])
                server.send_message(msg)
                
            print(f"Alert sent: {subject}")
            
        except Exception as e:
            print(f"Failed to send alert: {e}")
    
    def monitor(self):
        """Main monitoring loop""" print(f"Starting RAID monitoring at {datetime.now()}")
        
        while True:
            status = self.check_raid_status()
            
            if status.get('status') == 'error':
                self.send_alert("RAID Error", 
                              f"RAID monitoring error: {status['message']}")
            elif status.get('failed_devices', 0) > 0:
                self.send_alert("RAID Failure Detected", 
                              f"Failed devices: {status['failed_devices']}\\n"
                              f"Array status: {status['array_status']}")
            elif status.get('array_status') != 'clean':
                self.send_alert("RAID Status Warning", 
                              f"Array status: {status['array_status']}\\n" f"This may indicate degraded performance or issues.")
            
            # Log status
            print(f"{datetime.now()}: RAID Status - {status.get('array_status', 'unknown')}")
            
            time.sleep(self.config.get('check_interval', 300))  # Default 5 minutes

if __name__ == "__main__":
    monitor = RAIDMonitor()
    monitor.monitor()`}
            />
          </div>
        </section>

        {/* Hardware Gallery */}
        <section id="hardware" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Hardware Gallery</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Visual documentation of the build process from initial components to final assembly
            </p>
          </div>
          <HardwareGallery images={hardwareImages} />
        </section>

        {/* Lessons Learned */}
        <section id="lessons" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Lessons Learned</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Challenges faced, solutions implemented, and skills developed throughout the project
            </p>
          </div>
          <LessonsLearned lessons={lessonsLearned} />
        </section>

        {/* Troubleshooting Guide */}
        <section id="troubleshooting" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Troubleshooting Guide</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Common issues encountered during the build and their solutions
            </p>
          </div>
          <TroubleshootingGuide issues={troubleshootingIssues} />
        </section>

        {/* Performance Metrics */}
        <section id="performance" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Performance Metrics</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Real-world performance data and system monitoring results
            </p>
          </div>
          <PerformanceMetrics metrics={performanceMetrics} />
        </section>

        {/* Resources */}
        <section id="resources" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Resources & Downloads</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Configuration files, scripts, documentation, and suggested next projects
            </p>
          </div>
          <ResourcesSection resources={resources} />
        </section>

        {/* GitHub Integration */}
        <section id="github" className="scroll-mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Source Code Repository</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Complete source code, documentation, and community contributions
            </p>
          </div>
          <GitHubIntegration repoData={githubData} />
        </section>

      </main>
      {/* Footer */}
      <footer className="bg-surface border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Project Information</h3>
              <div className="space-y-2 text-sm text-text-secondary">
                <p>Build Duration: 3 weeks</p>
                <p>Total Cost: $180</p>
                <p>Performance: 110+ MB/s</p>
                <p>Uptime: 99.8%</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {['Raspberry Pi OS', 'Samba', 'RAID 1', 'Python', 'Docker', 'systemd', 'mdadm', 'Linux']?.map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-brand-primary/10 text-brand-primary text-xs rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Connect</h3>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" onClick={() => window.open(githubData?.url, '_blank')}>
                  <Icon name="Github" size={20} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Icon name="Mail" size={20} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Icon name="Linkedin" size={20} />
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date()?.getFullYear()} TechBlog Portfolio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProjectDeepDive;