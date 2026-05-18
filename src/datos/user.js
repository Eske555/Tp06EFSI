const user = {
  nombre: "nacho",
  username: "Nacho",
  followers: "6767",
  following: 1,
  posts: 10,
  likes: "67K",
  bio: "me gustan los gatos",
  avatar: "https://i.pravatar.cc/150?img=52",
  verificado: false
}

export default user

// Usuarios simulados para las stories y posts del feed
export const storiesUsers = [
  { id: 1, username: "Rageylo", avatar: "https://i.pravatar.cc/60?img=10" },
  { id: 2, username: "Feli", avatar: "https://i.pravatar.cc/60?img=11" },
  { id: 3, username: "Under", avatar: "https://i.pravatar.cc/60?img=12" },
  { id: 4, username: "Trosman", avatar: "https://i.pravatar.cc/60?img=13" },
  { id: 5, username: "LoLo", avatar: "https://i.pravatar.cc/60?img=14" },
  { id: 6, username: "Cole", avatar: "https://i.pravatar.cc/60?img=15" },
  { id: 7, username: "La Profe", avatar: "https://i.pravatar.cc/60?img=16" },
]

// Comentarios simulados para los posts
export const comentariosSimulados = [
  { id: 1, usuario: "Rageylo", texto: "Qué under 😍" },
  { id: 2, usuario: "LoLo", texto: "Me encanta esta foto!" },
  { id: 3, usuario: "La Profe", texto: "Que es useEffect?" },
  { id: 4, usuario: "Trosman", texto: "Adorable 🥰" },
]

// Captions simulados para los posts
export const captions = [
  "Viviendo mi mejor vida",
  "Humor de lunes",
  "Descansando tranquilo",
  "La hora dorada",
  "Me siento lindo hoy",
  "La aventura espera",
  "Domingo tranquilo",
  "Libre y salvaje",
  "Sol y bigotes",
  "Hora de la siesta",
  "Explorando el mundo",
  "Un dia perfecto",
]