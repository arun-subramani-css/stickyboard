import React, { useState, useEffect, useCallback } from 'react';
import { LandingPage } from './components/Auth';
import { Navbar } from './components/Navigation';
import { ProjectDashboard } from './components/Dashboard';
import { StickyNoteBoard } from './components/Board';
import { SettingsModal } from './components/Settings';
import { CalendarSidebar } from './components/Calendar';
import { signInWithGoogle, signOut, onAuthChange } from './services/authService';
import { loadUserData, saveUserData } from './services/firestoreService';
import { generateId } from './utils/helpers';
import { exportProjectToPDF } from './utils/pdfExport';

const App = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [subscriptionTier, setSubscriptionTier] = useState('free');
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [settings, setSettings] = useState({
    darkMode: false,
    autoSave: true,
    noteSize: 'medium',
    boardBackground: 'pattern',
  });
  const [showSettings, setShowSettings] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  
  // Load user data from Firestore
  const loadUserDataFromFirestore = useCallback(async (userId) => {
    try {
      const userData = await loadUserData(userId);
      setProjects(userData.projects || []);
      setSubscriptionTier(userData.subscriptionTier || 'free');
      if (userData.settings) {
        setSettings(userData.settings);
        // Apply dark mode immediately
        if (userData.settings.darkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  }, []);
  
  // Save on data change
  useEffect(() => {
    if (user && isAuthenticated) {
      saveUserData(user.uid, { projects, subscriptionTier, settings });
    }
  }, [projects, subscriptionTier, settings, user, isAuthenticated]);
  
  // Apply dark mode when settings change
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);
  
  const handleUpdateSettings = (newSettings) => {
    setSettings(newSettings);
  };
  
  // Initialize Firebase Auth listener
  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = onAuthChange(async (userData) => {
      if (userData) {
        setUser(userData);
        setIsAuthenticated(true);
        await loadUserDataFromFirestore(userData.uid);
        // Disable body scroll when authenticated
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        document.body.style.height = '100%';
      } else {
        setUser(null);
        setIsAuthenticated(false);
        setProjects([]);
        setCurrentProject(null);
        // Enable body scroll on landing page
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
        document.body.style.height = '';
      }
      setIsLoading(false);
    });
    
    return () => unsubscribe();
  }, [loadUserDataFromFirestore]);
  
  const handleSignIn = async () => {
    try {
      setIsLoading(true);
      const userData = await signInWithGoogle();
      setUser(userData);
      setIsAuthenticated(true);
      await loadUserDataFromFirestore(userData.uid);
    } catch (error) {
      console.error('Sign in error:', error);
      alert('Failed to sign in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSignOut = async () => {
    try {
      await signOut();
      setUser(null);
      setIsAuthenticated(false);
      setProjects([]);
      setCurrentProject(null);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };
  
  // Project management functions
  const createProject = ({ name, color }) => {
    const newProject = {
      id: generateId(),
      name,
      color,
      notes: [],
      connections: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects([...projects, newProject]);
  };
  
  const deleteProject = (projectId) => {
    setProjects(projects.filter(p => p.id !== projectId));
  };
  
  const renameProject = (projectId, newName) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, name: newName, updatedAt: Date.now() } : p
    ));
  };
  
  const duplicateProject = (project) => {
    const noteIdMap = {};
    const duplicatedNotes = (project.notes || []).map(n => {
      const newId = generateId();
      noteIdMap[n.id] = newId;
      return { ...n, id: newId };
    });
    const duplicatedConnections = (project.connections || []).map(conn => ({
      ...conn,
      id: generateId(),
      fromId: noteIdMap[conn.fromId] || conn.fromId,
      toId: noteIdMap[conn.toId] || conn.toId,
    }));
    const newProject = {
      ...project,
      id: generateId(),
      name: `${project.name} (Copy)`,
      notes: duplicatedNotes,
      connections: duplicatedConnections,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects([...projects, newProject]);
  };
  
  const exportProject = (project) => {
    const data = JSON.stringify(project, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.replace(/[^a-z0-9]/gi, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportProjectAsPDF = async (project) => {
    await exportProjectToPDF(project);
  };
  
  const importProject = (projectData) => {
    const noteIdMap = {};
    const newProject = {
      ...projectData,
      id: generateId(),
      name: projectData.name || 'Imported Project',
      notes: (projectData.notes || []).map(n => {
        const newId = generateId();
        noteIdMap[n.id] = newId;
        return { ...n, id: newId };
      }),
      connections: (projectData.connections || []).map(conn => ({
        ...conn,
        id: generateId(),
        fromId: noteIdMap[conn.fromId] || conn.fromId,
        toId: noteIdMap[conn.toId] || conn.toId,
      })),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects([...projects, newProject]);
  };
  
  const updateProject = (updatedProject) => {
    setProjects(projects.map(p => p.id === updatedProject.id ? updatedProject : p));
    if (currentProject?.id === updatedProject.id) {
      setCurrentProject(updatedProject);
    }
  };
  
  // Loading state
  if (isLoading) {
    return (
      <div className="h-full w-full gradient-bg flex items-center justify-center overflow-hidden" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/80">Loading...</p>
        </div>
      </div>
    );
  }
  
  // Not authenticated - show landing page
  if (!isAuthenticated) {
    return <LandingPage onSignIn={handleSignIn} isLoading={isLoading} />;
  }
  
  // Authenticated - show app
  return (
    <div className="h-full w-full overflow-hidden flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}>
      <Navbar
        user={user}
        currentProject={currentProject}
        onBackToDashboard={() => setCurrentProject(null)}
        onSignOut={handleSignOut}
        onOpenSettings={() => setShowSettings(true)}
        onOpenCalendar={() => setShowCalendar(!showCalendar)}
        darkMode={settings.darkMode}
      />
      
      <div className="flex-1 overflow-hidden min-h-0">
        {currentProject ? (
          <StickyNoteBoard
            project={currentProject}
            onUpdateProject={updateProject}
          />
        ) : (
          <ProjectDashboard
            projects={projects}
            subscriptionTier={subscriptionTier}
            onCreateProject={createProject}
            onSelectProject={setCurrentProject}
            onDeleteProject={deleteProject}
            onRenameProject={renameProject}
            onDuplicateProject={duplicateProject}
            onExportProject={exportProject}
            onExportProjectAsPDF={exportProjectAsPDF}
            onImportProject={importProject}
          />
        )}
      </div>
      
      <CalendarSidebar
        projects={projects}
        isOpen={showCalendar}
        onClose={() => setShowCalendar(false)}
      />
      
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />
    </div>
  );
};

export default App;
