import PostCard from "./PostCard"
import "../estilos/Feed.css"

function Feed({ posts, onSeleccionar }) {
  // Mientras los posts no llegaron de la API, muestra un spinner
  if (posts.length === 0) {
    return (
      <div className="feed__loading">
        <div className="feed__spinner"></div>
        <p>Cargando publicaciones...</p>
      </div>
    )
  }

  return (
    <section className="feed">
      <h2 className="feed__titulo">TRENDING</h2>
      <div className="feed__grilla">
        {/* Recorre el array de posts y genera una tarjeta por cada uno */}
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onSeleccionar={onSeleccionar}
          />
        ))}
      </div>
    </section>
  )
}

export default Feed
