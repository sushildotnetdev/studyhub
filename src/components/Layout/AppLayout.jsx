import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { IoIosArrowDown } from "react-icons/io";
import { AiOutlineHome } from "react-icons/ai";
import { PiHeadCircuitThin } from "react-icons/pi";
import { CiDroplet } from "react-icons/ci";
import { TbHierarchy2 } from "react-icons/tb";
import { LuChevronsUpDown } from "react-icons/lu";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { to: '/', label: 'All studies', icon: <AiOutlineHome size={18} /> },
  {
    label: 'Study outline',
    id: 'N4909-266',
    icon: <TbHierarchy2 size={18} />,
    children: [
      { to: '/country', label: 'Countries' },
      { to: '/site', label: 'Sites' },
    ]
  },
  { to: '/ai', label: 'AI assistant', icon: <PiHeadCircuitThin size={18} /> },
  { to: '/schedule', label: 'Schedule of Activities', icon: <CiDroplet size={18} /> },
];

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [collapseOpen, setCollapseOpen] = useState(true);

  const openWidth = 240;
  const closedWidth = 50;
  const currentWidth = sidebarOpen ? openWidth : closedWidth;

  return (
    <div 
      className="app-container" 
      style={{ gridTemplateColumns: `${currentWidth}px 1fr` }}
    >
      {/* TOGGLE BUTTON */}
      <button
        className="sidebar-toggle-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{ left: sidebarOpen ? `${openWidth - 18}px` : `${(closedWidth / 2) - 16}px` }}
      >
        {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      {/* SIDEBAR */}
      <aside className="sidebar-aside">
        <div 
          className="sidebar-content"
          style={{ 
            width: `${openWidth}px`, 
            opacity: sidebarOpen ? 1 : 0, 
            visibility: sidebarOpen ? "visible" : "hidden" 
          }}
        >
          <div className="study-design-box">
            <div className="study-design-inner">
              <TbHierarchy2 size={18} />
              <span>Study Design</span>
              <LuChevronsUpDown size={14} style={{ marginLeft: "auto" }} />
            </div>
          </div>

          <nav className="sidebar-nav">
            {navItems.map((item, i) => (
              <div key={i}>
                {item.id && <div className="study-id-label">{item.id}</div>}

                {item.to ? (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </NavLink>
                ) : (
                  <div className="sidebar-link" onClick={() => setCollapseOpen(!collapseOpen)}>
                    {item.icon}
                    <span>{item.label}</span>
                    <IoIosArrowDown className={`arrow-icon ${collapseOpen ? "open" : ""}`} />
                  </div>
                )}

                {item.children && collapseOpen && (
                  <div className="nested-container">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        className={({ isActive }) => `sub-link ${isActive ? "sub-active" : ""}`}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
