import { useState } from "react"
import { comentariosSimulados } from "../datos/user"
import user from "../datos/user"
import "../estilos/PostModal.css"

function PostModal({ post, onCerrar }) {
  // Si el usuario ya dio like en este modal
  const [liked, setLiked] = useState(false)
  // Contador de likes que se puede incrementar o decrementar
  const [likes, setLikes] = useState(post.likes)
  // Si el usuario guardó la publicación
  const [guardado, setGuardado] = useState(false)
  // Texto que el usuario está escribiendo en el input de comentarios
  const [comentario, setComentario] = useState("")
  // Lista de comentarios (arranca con los simulados y se pueden agregar nuevos)
  const [comentarios, setComentarios] = useState(comentariosSimulados)

  // Suma o resta un like según el estado actual
  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }
    setLiked(!liked)
  }

  // Agrega el comentario escrito a la lista y limpia el input
  const handleComentario = (e) => {
    e.preventDefault()
    if (comentario.trim() === "") return
    const nuevo = {
      id: Date.now(),
      usuario: user.username,
      texto: comentario.trim()
    }
    setComentarios([...comentarios, nuevo])
    setComentario("")
  }

  // Cierra el modal solo si el click fue en el fondo oscuro, no en el contenido
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onCerrar()
    }
  }

  return (
    <div className="modal__backdrop" onClick={handleBackdropClick}>
      <div className="modal__contenedor">
        {/* Imagen */}
        <div className="modal__imagen-lado">
          <img
            src={post.url}
            alt="Cat post"
            className="modal__imagen"
          />
        </div>

        {/* Detalle */}
        <div className="modal__detalle">
          {/* Header del post */}
          <div className="modal__header">
            <div className="modal__user-info">
              <img
                src={post.avatar}
                alt={post.username}
                className="modal__avatar"
              />
              <div>
                <span className="modal__username">@{post.username}</span>
                <span className="modal__fecha">{post.fecha}</span>
              </div>
            </div>
            <button className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M18 6 6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Caption */}
          <div className="modal__caption">
            <span className="modal__caption-user">@{post.username}</span>
            <span className="modal__caption-texto"> {post.caption}</span>
          </div>

          {/* Comentarios */}
          <div className="modal__comentarios">
            {comentarios.map((c) => (
              <div key={c.id} className="modal__comentario">
                <span className="modal__comentario-user">@{c.usuario}</span>
                <span className="modal__comentario-texto"> {c.texto}</span>
              </div>
            ))}
          </div>

          {/* Acciones */}
          <div className="modal__acciones">
            <div className="modal__acciones-izq">
              <button
                className={`modal__btn ${liked ? "modal__btn--liked" : ""}`}
                onClick={handleLike}
                aria-label="Like"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill={liked ? "#ff4d6d" : "none"}>
                  <path
                    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
                    stroke={liked ? "#ff4d6d" : "white"}
                    strokeWidth="2"
                  />
                </svg>
              </button>
              <button className="modal__btn" aria-label="Comment">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="modal__btn" aria-label="Share">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2 11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="m22 2-7 20-4-9-9-4 20-7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <button
              className={`modal__btn ${guardado ? "modal__btn--guardado" : ""}`}
              onClick={() => setGuardado(!guardado)}
              aria-label="Guardar"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill={guardado ? "white" : "none"}>
                <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Contador de likes actualizado en tiempo real */}
          <div className="modal__likes">
            <strong>{likes.toLocaleString()} likes</strong>
          </div>

          {/* Input para que el usuario escriba y publique un comentario nuevo */}
          <form className="modal__comentar" onSubmit={handleComentario}>
            <input
              type="text"
              placeholder="Agregar un comentario..."
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              className="modal__comentar-input"
            />
            <button
              type="submit"
              className="modal__comentar-btn"
              disabled={comentario.trim() === ""}
            >
              Publicar
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default PostModal
