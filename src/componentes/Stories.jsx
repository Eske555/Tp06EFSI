import { storiesUsers } from "../datos/user"
import "../estilos/Stories.css"

function Stories() {
  return (
    <section className="stories">
      <h2 className="stories__titulo">STORIES</h2>
      <div className="stories__lista">
        {/* Recorre los usuarios simulados y genera un avatar por cada uno */}
        {storiesUsers.map((story) => (
          <div key={story.id} className="stories__item">
            <div className="stories__avatar-ring">
              <img
                src={story.avatar}
                alt={story.username}
                className="stories__avatar"
              />
            </div>
            <span className="stories__username">{story.username}</span>
          </div>
        ))}
        {/* Botón decorativo para indicar que hay más stories */}
        <button className="stories__next" aria-label="Ver más stories">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="m9 18 6-6-6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  )
}

export default Stories
