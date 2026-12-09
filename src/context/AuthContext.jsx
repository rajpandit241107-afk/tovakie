import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const DEFAULT_STUDENT = {
  id: 'STU-2026-8419',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@student.edu',
  college: 'NIT Trichy · B.Tech CSE (2027)',
  skills: ['React', 'Tailwind CSS', 'Python', 'SQL'],
  verifiedBadges: ['Frontend Web Dev (Top 5%)', 'Git & GitHub'],
  appliedInternships: ['int-1'],
  enrolledCourses: ['crs-3'],
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tovakie_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const persistUser = (nextUser) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem('tovakie_user', JSON.stringify(nextUser));
      } else {
        localStorage.removeItem('tovakie_user');
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const login = ({ email, name }) => {
    const loggedInUser = {
      ...DEFAULT_STUDENT,
      email: email || DEFAULT_STUDENT.email,
      name: name || (email ? email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : DEFAULT_STUDENT.name),
    };
    persistUser(loggedInUser);
    return loggedInUser;
  };

  const register = ({ name, email, college }) => {
    const newUser = {
      ...DEFAULT_STUDENT,
      id: `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      email,
      college: college || 'University Student',
      appliedInternships: [],
      enrolledCourses: [],
    };
    persistUser(newUser);
    return newUser;
  };

  const logout = () => {
    persistUser(null);
  };

  const applyToInternship = (internshipId) => {
    if (!user) return false;
    if (user.appliedInternships.includes(internshipId)) return true;
    const updated = {
      ...user,
      appliedInternships: [...user.appliedInternships, internshipId],
    };
    persistUser(updated);
    return true;
  };

  const enrollInCourse = (courseId) => {
    if (!user) return false;
    if (user.enrolledCourses.includes(courseId)) return true;
    const updated = {
      ...user,
      enrolledCourses: [...user.enrolledCourses, courseId],
    };
    persistUser(updated);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        applyToInternship,
        enrollInCourse,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
