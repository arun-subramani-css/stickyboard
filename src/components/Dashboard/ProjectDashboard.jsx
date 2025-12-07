import React, { useState } from 'react';
import { Button, ConfirmDialog } from '../Common';
import ProjectCard from './ProjectCard';
import CreateProjectModal from './CreateProjectModal';
import UpgradeModal from './UpgradeModal';
import RenameModal from './RenameModal';

const ProjectDashboard = ({ 
  projects, 
  subscriptionTier, 
  onCreateProject, 
  onSelectProject, 
  onDeleteProject, 
  onRenameProject, 
  onDuplicateProject, 
  onExportProject,
  onExportProjectAsPDF,
  onImportProject 
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showRenameModal, setShowRenameModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const maxProjects = subscriptionTier === 'premium' ? Infinity : 6;
  const canCreateProject = projects.length < maxProjects;
  
  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleCreateClick = () => {
    if (canCreateProject) {
      setShowCreateModal(true);
    } else {
      setShowUpgradeModal(true);
    }
  };
  
  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target.result);
            if (data.name && Array.isArray(data.notes)) {
              if (!canCreateProject) {
                setShowUpgradeModal(true);
                return;
              }
              onImportProject(data);
            } else {
              alert('Invalid project file format');
            }
          } catch {
            alert('Failed to parse project file');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };
  
  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-gray-50 via-violet-50/20 to-purple-50/20 dark:from-gray-900 dark:via-violet-950/30 dark:to-purple-950/30 transition-colors duration-300 relative overscroll-none" data-scrollable style={{ overscrollBehavior: 'none' }}>
      {/* Futuristic background effects - Fixed to prevent wobbling */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{ willChange: 'transform', contain: 'layout style paint' }}>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" style={{ willChange: 'opacity', animation: 'pulse 4s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" style={{ willChange: 'opacity', animation: 'pulse 4s ease-in-out infinite', animationDelay: '1.33s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" style={{ willChange: 'opacity', animation: 'pulse 4s ease-in-out infinite', animationDelay: '2.66s' }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 dark:from-violet-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-2">Your Projects</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-lg">
              {projects.length}/{maxProjects === Infinity ? '∞' : maxProjects} projects used
              {subscriptionTier === 'free' && projects.length >= 4 && (
                <span className="text-amber-600 dark:text-amber-400 ml-2 font-medium">• {maxProjects - projects.length} remaining</span>
              )}
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="secondary" onClick={handleImport}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Import
            </Button>
            <Button onClick={handleCreateClick}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Project
            </Button>
          </div>
        </div>
        
        {/* Search */}
        {projects.length > 0 && (
          <div className="mb-6">
            <div className="relative max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300 shadow-sm hover:shadow-md"
              />
            </div>
          </div>
        )}
        
        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-28 h-28 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-violet-500/10">
              <span className="text-6xl opacity-70">📋</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">No projects yet</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">Create your first project to get started!</p>
            <Button onClick={() => setShowCreateModal(true)}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create First Project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project, i) => (
              <div key={project.id} className="fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <ProjectCard
                  project={project}
                  onClick={() => onSelectProject(project)}
                  onDelete={() => setShowDeleteConfirm(project)}
                  onRename={() => setShowRenameModal(project)}
                  onDuplicate={() => {
                    if (!canCreateProject) {
                      setShowUpgradeModal(true);
                    } else {
                      onDuplicateProject(project);
                    }
                  }}
                  onExport={() => onExportProject(project)}
                  onExportAsPDF={() => onExportProjectAsPDF(project)}
                />
              </div>
            ))}
          </div>
        )}
        
        {/* Limit warning */}
        {!canCreateProject && (
          <div className="mt-8 p-5 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-900/30 dark:via-orange-900/30 dark:to-yellow-900/30 border-2 border-amber-200 dark:border-amber-800 rounded-2xl flex items-center gap-4 shadow-lg shadow-amber-500/10">
            <div className="w-12 h-12 bg-amber-400 dark:bg-amber-600 rounded-xl flex items-center justify-center text-2xl shadow-md">⚠️</div>
            <div className="flex-1">
              <p className="font-bold text-amber-900 dark:text-amber-200 text-lg">Project limit reached</p>
              <p className="text-amber-700 dark:text-amber-300">Upgrade to Premium for unlimited projects</p>
            </div>
            <Button size="sm" onClick={() => setShowUpgradeModal(true)}>Upgrade</Button>
          </div>
        )}
      </div>
      
      {/* Modals */}
      <CreateProjectModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={onCreateProject}
      />
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
      <ConfirmDialog
        isOpen={!!showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(null)}
        onConfirm={() => { onDeleteProject(showDeleteConfirm.id); setShowDeleteConfirm(null); }}
        title="Delete Project"
        message={`Are you sure you want to delete "${showDeleteConfirm?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        danger
      />
      <RenameModal
        isOpen={!!showRenameModal}
        onClose={() => setShowRenameModal(null)}
        currentName={showRenameModal?.name || ''}
        onRename={(newName) => { onRenameProject(showRenameModal.id, newName); setShowRenameModal(null); }}
      />
    </div>
  );
};

export default ProjectDashboard;

