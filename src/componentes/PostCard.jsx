import { useState } from "react"
import "../estilos/PostCard.css"

function PostCard({ post, onSeleccionar }) {
  // Estado local: si el usuario dio like a esta tarjeta
  const [liked, setLiked] = useState(false)

  // Alterna el like sin propagar el click al contenedor (que abriría el modal)
  const handleLike = (e) => {
    e.stopPropagation()
    setLiked(!liked)
  }

  return (
    // Al hacer click en la tarjeta, avisa al padre qué post fue seleccionado
    <div className="post-card" onClick={() => onSeleccionar(post)}>
      <div className="post-card__imagen-wrapper">
        <img
          src={post.url}
          alt="Cat post"
          className="post-card__imagen"
          loading="lazy"
        />
        {/* Overlay con botones que aparece al hacer hover */}
        <div className="post-card__overlay">
          <div className="post-card__acciones">
            <button
              className={`post-card__btn ${liked ? "post-card__btn--liked" : ""}`}
              onClick={handleLike}
              aria-label="Like"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={liked ? "#ff4d6d" : "none"}>
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
                  stroke={liked ? "#ff4d6d" : "white"}
                  strokeWidth="2"
                />
              </svg>
            </button>
            <button className="post-card__btn" aria-label="Comment">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="post-card__btn" aria-label="Share">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 2 11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="m22 2-7 20-4-9-9-4 20-7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Footer con avatar y nombre del autor */}
      <div className="post-card__footer">
        <img
          src={post.avatar}
          alt={post.username}
          className="post-card__user-avatar"
        />
        <span className="post-card__username">@{post.username}</span>
      </div>
    </div>
  )
}

export default PostCard
