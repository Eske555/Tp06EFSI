import user from "../datos/user"
import "../estilos/Sidebar.css"

function Sidebar({ vistaActual, onNavigate }) {
  const navItems = [
    {
      id: "feed",
      label: "Home",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: "explore",
      label: "Explore",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: "reels",
      label: "Reels",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" stroke="currentColor" strokeWidth="2"/>
          <line x1="7" y1="2" x2="7" y2="22" stroke="currentColor" strokeWidth="2"/>
          <line x1="17" y1="2" x2="17" y2="22" stroke="currentColor" strokeWidth="2"/>
          <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2"/>
          <line x1="2" y1="7" x2="7" y2="7" stroke="currentColor" strokeWidth="2"/>
          <line x1="2" y1="17" x2="7" y2="17" stroke="currentColor" strokeWidth="2"/>
          <line x1="17" y1="17" x2="22" y2="17" stroke="currentColor" strokeWidth="2"/>
          <line x1="17" y1="7" x2="22" y2="7" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: "igtv",
      label: "IGTV",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
          <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2"/>
          <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: "notificaciones",
      label: "Notification",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
  ]

  return (
    <aside className="sidebar">
      {/* Perfil del usuario */}
      <div className="sidebar__perfil" onClick={() => onNavigate("perfil")}>
        <div className="sidebar__avatar-wrapper">
          <img
            src={user.avatar}
            alt={user.username}
            className="sidebar__avatar"
          />
        </div>
        <div className="sidebar__info">
          <div className="sidebar__nombre">
            {user.nombre}
            {user.verificado && (
              <svg className="sidebar__verificado" width="16" height="16" viewBox="0 0 24 24" fill="#4f9cf9">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
              </svg>
            )}
          </div>
          <div className="sidebar__username">@{user.username}</div>
        </div>
      </div>

      {/* Stats */}
      <div className="sidebar__stats">
        <div className="sidebar__stat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="white" strokeWidth="2"/>
            <circle cx="9" cy="7" r="4" stroke="white" strokeWidth="2"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="white" strokeWidth="2"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="white" strokeWidth="2"/>
          </svg>
          <span>{user.followers}</span>
        </div>
        <div className="sidebar__stat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" stroke="white" strokeWidth="2"/>
          </svg>
          <span>900K</span>
        </div>
      </div>

      {/* Navegación */}
      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar__nav-item ${vistaActual === item.id ? "sidebar__nav-item--activo" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar__nav-icon">{item.icon}</span>
            <span className="sidebar__nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
