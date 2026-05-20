import { useState } from "react"
import user from "../datos/user"
import "../estilos/PerfilUsuario.css"

function PerfilUsuario({ posts, onSeleccionar }) {
  // Tab activa: "publicaciones", "guardados" o "etiquetados"
  const [tabActiva, setTabActiva] = useState("publicaciones")

  // Al abrir un post desde el perfil, sobreescribe el username y avatar con los del usuario logueado
  const handleSeleccionar = (post) => {
    onSeleccionar({
      ...post,
      username: user.username,
      avatar: user.avatar,
    })
  }

  return (
    <div className="perfil">
      {/* Header del perfil */}
      <div className="perfil__header">
        <div className="perfil__avatar-wrapper">
          <img
            src={user.avatar}
            alt={user.nombre}
            className="perfil__avatar"
          />
        </div>

        <div className="perfil__info">
          <div className="perfil__nombre-row">
            <h1 className="perfil__nombre">{user.username}</h1>
            <button className="perfil__btn-editar">Editar perfil</button>
            <button className="perfil__btn-config" aria-label="Configuración">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="white" strokeWidth="2"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="white" strokeWidth="2"/>
              </svg>
            </button>
          </div>

          <div className="perfil__stats">
            <div className="perfil__stat">
              <strong>{posts.length}</strong>
              <span>publicaciones</span>
            </div>
            <div className="perfil__stat">
              <strong>{user.followers}</strong>
              <span>seguidores</span>
            </div>
            <div className="perfil__stat">
              <strong>{user.following}</strong>
              <span>seguidos</span>
            </div>
          </div>

          <div className="perfil__bio">
            <strong>{user.nombre}</strong>
            <p>{user.bio}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="perfil__tabs">
        <button
          className={`perfil__tab ${tabActiva === "publicaciones" ? "perfil__tab--activa" : ""}`}
          onClick={() => setTabActiva("publicaciones")}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
            <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
            <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
            <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
          </svg>
          PUBLICACIONES
        </button>
        <button
          className={`perfil__tab ${tabActiva === "guardados" ? "perfil__tab--activa" : ""}`}
          onClick={() => setTabActiva("guardados")}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          GUARDADOS
        </button>
        <button
          className={`perfil__tab ${tabActiva === "etiquetados" ? "perfil__tab--activa" : ""}`}
          onClick={() => setTabActiva("etiquetados")}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="7" y1="7" x2="7.01" y2="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          ETIQUETADOS
        </button>
      </div>

      {/* Grilla de publicaciones: solo se muestra si la tab activa es "publicaciones" */}
      {tabActiva === "publicaciones" && (
        <div className="perfil__grilla">
          {posts.map((post) => (
            <div
              key={post.id}
              className="perfil__post"
              onClick={() => handleSeleccionar(post)}
            >
              <img
                src={post.url}
                alt="Cat post"
                className="perfil__post-img"
                loading="lazy"
              />
              <div className="perfil__post-overlay">
                <span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>
                  </svg>
                  {post.likes}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tabActiva === "guardados" && (
        <div className="perfil__vacio">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" stroke="#8899aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p>No hay publicaciones guardadas</p>
        </div>
      )}

      {tabActiva === "etiquetados" && (
        <div className="perfil__vacio">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" stroke="#8899aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p>No hay publicaciones etiquetadas</p>
        </div>
      )}
    </div>
  )
}

export default PerfilUsuario
