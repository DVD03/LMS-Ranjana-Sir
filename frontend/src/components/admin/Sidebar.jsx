import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';
import logo from '../../assets/logo.png';
import {
  LayoutDashboard,
  UserCog,
  GraduationCap,
  BookOpen,
  CreditCard,
  Activity,
  Presentation,
  Receipt,
  Wallet,
  PiggyBank,
  ChartLine,
  ClipboardCheck,
  FileText,
  LogOut,
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const allNavItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/Dashboard", group: "Overview" },
    { name: "Students", icon: GraduationCap, path: "/admin/students", group: "Academic" },
    { name: "Subjects", icon: BookOpen, path: "/admin/subjects", group: "Academic" },
    { name: "Class", icon: Presentation, path: "/admin/class", group: "Academic" },
    { name: "Student Activities", icon: Activity, path: "/admin/student-activities", group: "Academic" },
    { name: "Exam", icon: FileText, path: "/admin/exam", group: "Exams & Results" },
    { name: "Marks", icon: ClipboardCheck, path: "/admin/marks", group: "Exams & Results" },
    { name: "Payment", icon: CreditCard, path: "/admin/payment", group: "Finance" },
    { name: "Finance", icon: ChartLine, path: "/admin/income", group: "Finance" },
    { name: "Extra Income", icon: PiggyBank, path: "/admin/extra-income", group: "Finance" },
    { name: "Expenses", icon: Receipt, path: "/admin/expenses", group: "Finance" },
    { name: "Employee", icon: UserCog, path: "/admin/employee", group: "Staff" },
    { name: "Salary", icon: Wallet, path: "/admin/salary", group: "Staff" },
  ];

  const groupOrder = ["Overview", "Academic", "Exams & Results", "Finance", "Staff"];

  // Get user type and permissions
  const userType = localStorage.getItem('userType');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userPermissions = user.permissions || {};

  // Filter nav items based on user permissions
  const navItems = allNavItems.filter(item => {
    // Admin can see all items
    if (userType === 'admin') {
      return true;
    }
    // Employee can see items they have permission for
    if (item.name === 'Student Activities') {
      return userPermissions['Student Activities'] === true || userPermissions['Students'] === true || userPermissions['Payment'] === true;
    }
    return userPermissions[item.name] === true;
  });

  const groupedNav = groupOrder
    .map((group) => ({ group, items: navItems.filter((item) => item.group === group) }))
    .filter((section) => section.items.length > 0);

  useEffect(() => {
    const toggleHandler = () => setIsMobileOpen((prev) => !prev);
    const closeHandler = () => setIsMobileOpen(false);
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsMobileOpen(false);
      }
    };
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };

    document.addEventListener('toggle-sidebar', toggleHandler);
    document.addEventListener('close-sidebar', closeHandler);
    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleEsc);

    return () => {
      document.removeEventListener('toggle-sidebar', toggleHandler);
      document.removeEventListener('close-sidebar', closeHandler);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    window.location.href = item.path;
    setIsMobileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    window.location.href = '/admin/login';
    setIsMobileOpen(false);
  };

  return (
    <>
      <aside className={`sidebar ${isMobileOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-circle">
            <img src={logo} alt="Educo Institute Logo" className="logo-image" />
          </div>
          <div className="logo-text-group">
            <span className="logo-text">EDUCO INSTITUTE</span>
            <span className="logo-subtitle">Admin Portal</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {groupedNav.map((section) => (
            <div className="nav-section-group" key={section.group}>
              <div className="nav-section-title">{section.group}</div>
              <div className="nav-section-items">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname.toLowerCase() === item.path.toLowerCase();
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                      title={item.name}
                    >
                      <Icon className="nav-lucide" aria-hidden="true" />
                      <span className="nav-label">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-profile">
            <div className="sidebar-profile-avatar">
              {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="sidebar-profile-info">
              <span className="sidebar-profile-name">{user.name || 'Admin'}</span>
              <span className="sidebar-profile-role">{userType === 'admin' ? 'Administrator' : 'Staff'}</span>
            </div>
            <button
              type="button"
              className="sidebar-logout-btn"
              onClick={handleLogout}
              title="Log out"
              aria-label="Log out"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
      {isMobileOpen && <div className="sidebar-overlay" onClick={() => setIsMobileOpen(false)} />}
    </>
  );
};

export default Sidebar;

