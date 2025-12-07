import React, { useState, useMemo } from 'react';

const CalendarSidebar = ({ projects, isOpen, onClose }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Get all project creation dates
  const projectDates = useMemo(() => {
    const dates = {};
    projects.forEach(project => {
      const date = new Date(project.createdAt);
      const dateKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      if (!dates[dateKey]) {
        dates[dateKey] = [];
      }
      dates[dateKey].push(project);
    });
    return dates;
  }, [projects]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + direction, 1));
  };

  const hasProjectsOnDate = (day) => {
    if (!day) return false;
    const dateKey = `${currentMonth.getFullYear()}-${currentMonth.getMonth()}-${day}`;
    return projectDates[dateKey] && projectDates[dateKey].length > 0;
  };

  const getProjectsOnDate = (day) => {
    if (!day) return [];
    const dateKey = `${currentMonth.getFullYear()}-${currentMonth.getMonth()}-${day}`;
    return projectDates[dateKey] || [];
  };

  const days = getDaysInMonth(currentMonth);
  const today = new Date();
  const isToday = (day) => {
    return day === today.getDate() &&
           currentMonth.getMonth() === today.getMonth() &&
           currentMonth.getFullYear() === today.getFullYear();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-md z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-80 lg:w-96 bg-gradient-to-br from-gray-900 via-violet-900/30 to-purple-900/30 backdrop-blur-2xl border-l border-violet-500/50 shadow-2xl shadow-violet-500/20 z-50 transform transition-transform duration-300 ease-out overflow-y-auto neon-border ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Futuristic glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Calendar
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-white/10 transition-all duration-300 hover:rotate-90"
            >
              <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Month Navigation */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-violet-500/20 backdrop-blur-xl">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-110"
            >
              <svg className="w-5 h-5 text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h3 className="text-lg font-semibold text-white">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-110"
            >
              <svg className="w-5 h-5 text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Week Days Header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center text-xs font-semibold text-violet-300/70 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              const hasProjects = hasProjectsOnDate(day);
              const projectsOnDate = getProjectsOnDate(day);
              const todayClass = isToday(day) ? 'ring-2 ring-pink-500 ring-offset-2 ring-offset-gray-900' : '';

              if (day === null) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }

              return (
                <div
                  key={day}
                  className={`relative aspect-square rounded-xl transition-all duration-300 cursor-pointer group ${
                    hasProjects
                      ? 'bg-gradient-to-br from-violet-500/30 to-purple-500/30 border border-violet-400/50 hover:from-violet-500/50 hover:to-purple-500/50 hover:scale-110 hover:shadow-lg hover:shadow-violet-500/50'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  } ${todayClass}`}
                >
                  <div className="flex flex-col items-center justify-center h-full p-1">
                    <span className={`text-sm font-medium ${
                      hasProjects ? 'text-white' : 'text-gray-400'
                    } ${isToday(day) ? 'text-pink-300 font-bold' : ''}`}>
                      {day}
                    </span>
                    {hasProjects && (
                      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-0.5">
                        {projectsOnDate.slice(0, 3).map((project, i) => (
                          <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: project.color }}
                          />
                        ))}
                        {projectsOnDate.length > 3 && (
                          <span className="text-[8px] text-violet-300 font-bold">
                            +{projectsOnDate.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {/* Tooltip on hover */}
                  {hasProjects && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
                      <div className="bg-gray-900/95 backdrop-blur-xl border border-violet-500/50 rounded-xl p-3 shadow-2xl min-w-[200px]">
                        <div className="text-xs text-violet-300 mb-2">
                          {new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </div>
                        <div className="space-y-1.5">
                          {projectsOnDate.map((project) => (
                            <div
                              key={project.id}
                              className="flex items-center gap-2 text-xs text-white"
                            >
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: project.color }}
                              />
                              <span className="truncate">{project.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-violet-500/20 backdrop-blur-xl">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Total Projects</span>
                <span className="text-lg font-bold text-violet-300">{projects.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">This Month</span>
                <span className="text-lg font-bold text-purple-300">
                  {Object.keys(projectDates).filter(key => {
                    const [year, month] = key.split('-');
                    return parseInt(year) === currentMonth.getFullYear() && 
                           parseInt(month) === currentMonth.getMonth();
                  }).reduce((sum, key) => sum + projectDates[key].length, 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CalendarSidebar;

