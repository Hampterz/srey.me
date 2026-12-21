import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SearchAndFilter from './components/SearchAndFilter';
import FeaturedTutorial from './components/FeaturedTutorial';
import TutorialCard from './components/TutorialCard';
import CategorySection from './components/CategorySection';
import PopularResources from './components/PopularResources';
import RecentUpdates from './components/RecentUpdates';
import { useContent } from '../../contexts/ContentContext';

const TechnicalKnowledgeHub = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    difficulty: 'all',
    technology: 'all'
  });
  const [filteredTutorials, setFilteredTutorials] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const { content } = useContent();

  // Convert blog posts to tutorial format for compatibility
  const allTutorials = content?.blogPosts?.map(post => ({
    id: post?.id,
    title: post?.title,
    description: post?.excerpt || post?.content?.substring(0, 200) + '...',
    category: post?.category?.toLowerCase()?.replace(' ', '-'),
    difficulty: 'intermediate', // Default difficulty
    duration: post?.readTime * 10 || 60, // Estimate duration
    technologies: post?.tags || [],
    prerequisites: [],
    views: Math.floor(Math.random() * 20000) + 5000,
    comments: Math.floor(Math.random() * 100) + 10,
    likes: Math.floor(Math.random() * 500) + 50,
    completionRate: Math.floor(Math.random() * 40) + 60,
    lastUpdated: new Date(post?.updatedAt)?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }),
    steps: Math.floor(Math.random() * 10) + 5,
    rating: (Math.random() * 1.5 + 3.5)?.toFixed(1),
    reviews: Math.floor(Math.random() * 200) + 50,
    learningOutcomes: [
      "Understand core concepts",
      "Apply practical techniques",
      "Build real-world solutions",
      "Master best practices"
    ],
    featuredImage: post?.featuredImage,
    status: post?.status
  }))?.filter(tutorial => tutorial?.status === 'published') || [];

  // Featured tutorial (first published blog post)
  const featuredTutorial = allTutorials?.[0];

  // Filter tutorials based on search and filters
  useEffect(() => {
    let filtered = allTutorials;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(tutorial =>
        tutorial?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        tutorial?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        tutorial?.technologies?.some(tech => tech?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Apply category filter
    if (filters?.category !== 'all') {
      filtered = filtered?.filter(tutorial => tutorial?.category === filters?.category);
    }

    // Apply difficulty filter
    if (filters?.difficulty !== 'all') {
      filtered = filtered?.filter(tutorial => tutorial?.difficulty === filters?.difficulty);
    }

    // Apply technology filter
    if (filters?.technology !== 'all') {
      filtered = filtered?.filter(tutorial =>
        tutorial?.technologies?.some(tech =>
          tech?.toLowerCase()?.includes(filters?.technology?.replace('-', ' '))
        )
      );
    }

    setFilteredTutorials(filtered);
  }, [searchQuery, filters, allTutorials]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setIsLoading(true);
    // Simulate loading delay
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setIsLoading(true);
    // Simulate loading delay
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleViewTutorial = (tutorial) => {
    console.log('Viewing tutorial:', tutorial?.title);
    // In a real app, this would navigate to the tutorial detail page
  };

  const handleCategorySelect = (categoryId) => {
    setFilters(prev => ({ ...prev, category: categoryId }));
    // Scroll to tutorials section
    document.getElementById('tutorials-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResource = (resource) => {
    console.log('Downloading resource:', resource?.title);
    // In a real app, this would trigger the download
  };

  const handleViewUpdate = (update) => {
    console.log('Viewing update:', update?.title);
    // In a real app, this would navigate to the updated content
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-blue-600 to-blue-800" data-light-section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-sm border border-white/20">
                <Icon name="BookOpen" size={32} color="white" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-reveal">
              Technical Knowledge Hub
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed text-reveal stagger-1">
              Master complex technical concepts through hands-on tutorials, comprehensive guides, and practical resources. 
              From system administration to full-stack development, accelerate your learning journey with expert-crafted content.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">{allTutorials?.length || 0}+</div>
              <div className="text-white/80 text-sm">Tutorials</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {content?.blogPosts?.filter(p => p?.status === 'published')?.length || 0}
              </div>
              <div className="text-white/80 text-sm">Published</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {new Set(allTutorials?.flatMap(t => t?.technologies))?.size || 0}+
              </div>
              <div className="text-white/80 text-sm">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">4.8★</div>
              <div className="text-white/80 text-sm">Avg Rating</div>
            </div>
          </div>
        </div>
      </section>
      {/* Search and Filter */}
      <section className="py-12" data-light-section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SearchAndFilter
            onSearch={handleSearch}
            onFilterChange={handleFilterChange}
            filters={filters}
          />
        </div>
      </section>
      {/* Featured Tutorial */}
      {featuredTutorial && (
        <section className="py-12" data-light-section>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FeaturedTutorial
              tutorial={featuredTutorial}
              onViewTutorial={handleViewTutorial}
            />
          </div>
        </section>
      )}
      {/* Tutorials Grid */}
      <section id="tutorials-section" className="py-12 bg-surface" data-light-section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                {searchQuery || filters?.category !== 'all' || filters?.difficulty !== 'all' || filters?.technology !== 'all'
                  ? `Filtered Tutorials (${filteredTutorials?.length})`
                  : `All Tutorials (${allTutorials?.length})`
                }
              </h2>
              <p className="text-text-secondary">
                {searchQuery && `Results for "${searchQuery}"`}
                {filters?.category !== 'all' && ` • Category: ${filters?.category?.replace('-', ' ')}`}
                {filters?.difficulty !== 'all' && ` • Level: ${filters?.difficulty}`}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Grid3X3"
                iconPosition="left"
                className="text-text-secondary hover:text-brand-primary"
              >
                Grid View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="List"
                iconPosition="left"
                className="text-text-secondary hover:text-brand-primary"
              >
                List View
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)]?.map((_, index) => (
                <div key={index} className="bg-card rounded-xl border border-border p-6 animate-pulse">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-muted rounded-lg"></div>
                    <div className="w-16 h-6 bg-muted rounded"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="w-3/4 h-6 bg-muted rounded"></div>
                    <div className="w-full h-4 bg-muted rounded"></div>
                    <div className="w-2/3 h-4 bg-muted rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredTutorials?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTutorials?.slice(featuredTutorial ? 1 : 0)?.map((tutorial) => (
                <TutorialCard
                  key={tutorial?.id}
                  tutorial={tutorial}
                  onViewTutorial={handleViewTutorial}
                />
              ))}
            </div>
          ) : allTutorials?.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="BookOpen" size={24} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">No blog posts yet</h3>
              <p className="text-text-secondary mb-4">
                Use the admin dashboard to create your first blog post and share your knowledge!
              </p>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/admin-secret-dashboard-sreyas'}
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                Create Blog Post
              </Button>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Search" size={24} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">No tutorials found</h3>
              <p className="text-text-secondary mb-4">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setFilters({ category: 'all', difficulty: 'all', technology: 'all' });
                }}
                className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
      {/* Categories */}
      <section className="py-16" data-light-section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <CategorySection onCategorySelect={handleCategorySelect} />
        </div>
      </section>
      {/* Popular Resources */}
      <section className="py-16 bg-surface" data-light-section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <PopularResources onDownloadResource={handleDownloadResource} />
        </div>
      </section>
      {/* Recent Updates */}
      <section className="py-16" data-light-section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RecentUpdates onViewUpdate={handleViewUpdate} />
        </div>
      </section>
      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-br from-brand-primary to-brand-secondary">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
            <Icon name="Mail" size={32} color="white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with Latest Tutorials
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Get notified when we publish new tutorials, guides, and resources. 
            Join 10,000+ developers who trust our content for their learning journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 focus:outline-none"
            />
            <Button
              variant="default"
              size="lg"
              iconName="ArrowRight"
              iconPosition="right"
              className="bg-white text-brand-primary hover:bg-white/90 font-semibold"
            >
              Subscribe
            </Button>
          </div>
          <p className="text-white/70 text-sm mt-4">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12" data-light-section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center">
                  <Icon name="BookOpen" size={20} color="white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Knowledge Hub</h3>
                  <p className="text-sm text-text-secondary">Learn. Build. Share.</p>
                </div>
              </div>
              <p className="text-text-secondary mb-4 max-w-md">
                Empowering developers with practical tutorials, comprehensive guides, and hands-on resources 
                for modern technology stacks.
              </p>
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" className="text-text-secondary hover:text-brand-primary">
                  <Icon name="Github" size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="text-text-secondary hover:text-brand-primary">
                  <Icon name="Twitter" size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="text-text-secondary hover:text-brand-primary">
                  <Icon name="Linkedin" size={20} />
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-brand-primary transition-colors">System Administration</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Hardware Integration</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Full-Stack Development</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">DevOps Practices</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-brand-primary transition-colors">Download Center</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Code Templates</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Community Forum</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-text-secondary text-sm">
              © {new Date()?.getFullYear()} TechBlog Portfolio. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 sm:mt-0">
              <a href="#" className="text-text-secondary hover:text-brand-primary text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-text-secondary hover:text-brand-primary text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-text-secondary hover:text-brand-primary text-sm transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TechnicalKnowledgeHub;