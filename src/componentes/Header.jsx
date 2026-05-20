import "../estilos/Header.css"

function Header({ onNavigate, vistaActual }) {
  return (
    <header className="header">
      {/* Logo: al hacer click vuelve al feed */}
      <div className="header__logo" onClick={() => onNavigate("feed")} style={{ cursor: "pointer" }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2"/>
          <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2"/>
          <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
        </svg>
        <span className="header__logo-text">Instagram</span>
      </div>

      {/* Barra de búsqueda (visual, sin funcionalidad) */}
      <div className="header__search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="8" stroke="#8899aa" strokeWidth="2"/>
          <path d="m21 21-4.35-4.35" stroke="#8899aa" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Username, hashtag and story search"
          className="header__search-input"
        />
      </div>

      {/* Botones de acción: configuración, cámara, mensajes y nuevo post */}
      <div className="header__actions">
        <button className="header__icon-btn" aria-label="Settings">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="white" strokeWidth="2"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="white" strokeWidth="2"/>
          </svg>
        </button>
        <button className="header__icon-btn" aria-label="Camera">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" stroke="white" strokeWidth="2"/>
            <circle cx="12"  cy="13" r="4" stroke="white" strokeWidth="2"/>
          </svg>
        </button>
        <button className="header__icon-btn" aria-label="Messages">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M22 2 11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="m22 2-7 20-4-9-9-4 20-7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        {/* "New Post" navega al perfil del usuario */}
        <button className="header__new-post" onClick={() => onNavigate("perfil")}>
          <span>+</span> New Post
        </button>
      </div>
    </header>
  )
}

export default Header
