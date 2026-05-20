import { useEffect, useState } from "react"
import { getCats } from "./servicios/apiGatos"
import { captions } from "./datos/user"
import Header from "./componentes/Header"
import Sidebar from "./componentes/Sidebar"
import Stories from "./componentes/Stories"
import Feed from "./componentes/Feed"
import PostModal from "./componentes/PostModal"
import PerfilUsuario from "./componentes/PerfilUsuario"
import "./App.css"

// Avatares y usernames simulados para los posts
const avatares = [
  { avatar: "https://i.pravatar.cc/40?img=20", username: "Rageylo" },
  { avatar: "https://i.pravatar.cc/40?img=21", username: "LoLo" },
  { avatar: "https://i.pravatar.cc/40?img=22", username: "Trosman" },
  { avatar: "https://i.pravatar.cc/40?img=23", username: "La Profe" },
  { avatar: "https://i.pravatar.cc/40?img=24", username: "Under" },
  { avatar: "https://i.pravatar.cc/40?img=25", username: "Ajami" },
]

const fechas = [
  "Hace 2 horas", "Hace 5 horas", "Ayer", "Hace 2 días",
  "Hace 3 días", "Hace 1 semana", "Hace 2 semanas",
]

function App() {
  // Lista de publicaciones cargadas desde la API
  const [posts, setPosts] = useState([])
  // Publicación actualmente abierta en el modal (null = modal cerrado)
  const [postSeleccionado, setPostSeleccionado] = useState(null)
  // Vista activa: "feed", "perfil", "explore", etc.
  const [vistaActual, setVistaActual] = useState("feed")

  // Al montar el componente, trae 12 imágenes de la API y las enriquece con datos simulados
  useEffect(() => {
    const fetchCats = async () => {
      const data = await getCats(12)
      const postsEnriquecidos = data.map((cat, index) => {
        const userInfo = avatares[index % avatares.length]
        return {
          ...cat,
          avatar: userInfo.avatar,
          username: userInfo.username,
          caption: captions[index % captions.length],
          likes: Math.floor(Math.random() * 9000) + 500,
          fecha: fechas[index % fechas.length],
        }
      })
      setPosts(postsEnriquecidos)
    }

    fetchCats()
  }, [])

  // Cambia la vista activa y cierra el modal si estaba abierto
  const handleNavegar = (vista) => {
    setVistaActual(vista)
    setPostSeleccionado(null)
  }

  return (
    <div className="app">
      {/* Barra superior con logo, búsqueda y acciones */}
      <Header onNavigate={handleNavegar} vistaActual={vistaActual} />

      <div className="app__cuerpo">
        {/* Panel lateral con perfil y navegación */}
        <Sidebar vistaActual={vistaActual} onNavigate={handleNavegar} />

        <main className="app__contenido">
          {/* Vista principal: stories + grilla de publicaciones */}
          {vistaActual === "feed" && (
            <>
              <Stories />
              <Feed posts={posts} onSeleccionar={setPostSeleccionado} />
            </>
          )}

          {/* Vista de perfil del usuario emulado */}
          {vistaActual === "perfil" && (
            <PerfilUsuario posts={posts} onSeleccionar={setPostSeleccionado} />
          )}

          {/* Vistas no implementadas: muestra un cartel de "Próximamente" */}
          {(vistaActual === "explore" || vistaActual === "reels" || vistaActual === "igtv" || vistaActual === "notificaciones") && (
            <div className="app__proximamente">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#2a3a4a" strokeWidth="2"/>
                <path d="M12 8v4l3 3" stroke="#2a3a4a" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <p>Próximamente</p>
            </div>
          )}
        </main>
      </div>

      {/* Modal de detalle: se renderiza solo cuando hay un post seleccionado */}
      {postSeleccionado && (
        <PostModal
          post={postSeleccionado}
          onCerrar={() => setPostSeleccionado(null)}
        />
      )}
    </div>
  )
}

export default App
