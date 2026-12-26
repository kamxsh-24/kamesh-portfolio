import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

const RoleContext = createContext(null);

export const RoleProvider = ({ children }) => {
  // 'fullstack' (default) | 'testing' | 'sde'
  const [role, setRole] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_role');
      if (saved === 'qa') return 'testing';
      if (saved === 'fullstack' || saved === 'testing' || saved === 'sde') return saved;
    } catch {
      // ignore storage access errors
    }
    return 'fullstack';
  });

  useEffect(() => {
    try {
      localStorage.setItem('portfolio_role', role);
    } catch {
      // ignore storage access errors
    }
  }, [role]);

  const resume = useMemo(() => {
    if (role === 'testing') return personalInfo.resumes.testing;
    if (role === 'sde') return personalInfo.resumes.sde;
    return personalInfo.resumes.fullstack;
  }, [role]);

  const isFullStack = role === 'fullstack';
  const isTesting = role === 'testing';
  const isSDE = role === 'sde';

  const toggleRole = () => {
    setRole((prev) => {
      if (prev === 'fullstack') return 'testing';
      if (prev === 'testing') return 'sde';
      return 'fullstack';
    });
  };

  const roleLabels = {
    fullstack: 'FULL STACK DEVELOPER',
    testing: 'SOFTWARE TESTING (MANUAL & AUTOMATION)',
    sde: 'SOFTWARE DEVELOPER'
  };

  const modePillLabels = {
    fullstack: 'Mode: Full Stack',
    testing: 'Mode: Testing',
    sde: 'Mode: SDE'
  };

  const value = {
    role,
    setRole,
    toggleRole,
    isFullStack,
    isTesting,
    isSDE,
    resume,
    roleTitle: roleLabels[role] || roleLabels.fullstack,
    modePillText: modePillLabels[role] || modePillLabels.fullstack
  };

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
