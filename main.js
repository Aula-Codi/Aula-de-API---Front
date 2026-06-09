const input = document.getElementById('pesquisa')
const app = document.getElementById('app')

let posts = []

input.addEventListener('input', () => {
  const valor = input.value.toLowerCase()

  const filter = posts.filter((post) => {
    return post.title.toLowerCase().includes(valor)
  })

  render(filter)
})

async function buscarPosts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts')
  const data = await response.json()

  posts = data

  render(data.slice(0, 12))
}

function render(array) {
  app.innerHTML = ''

  if (array.length === 0) {
    app.innerHTML = `<p> Nenhum post encontrado</p>`
    return
  }

  array.forEach((post) => {
    app.innerHTML += `
     <div class="card">
        <h2>${post.title || post.titulo}</h2>
        ${post.body ? `<p>${post.body}</p>` : ''}
        <div>
         ${post.userId ? ` <h6>User: ${post.userId}</h6>` : ''}
          <h6>ID: ${post.id || post.post_id}</h6>
        </div>
      </div>
    `
  })
}

function filtrarPostUserUm() {
  const filter = posts.filter((post) => {
    return post.userId === 1
  })

  render(filter)
}

function filtrarPost5() {
  const filter = posts.filter((post) => {
    return post.id === 5
  })

  render(filter)
}

function mapTitulo() {
  const maps = posts.map((post) => {
    return {
      titulo: post.title,
      post_id: post.id,
    }
  })

  render(maps.slice(0, 12))
}

function ordenarPorId() {
  const order = [...posts].sort((a, b) => {
    return b.id - a.id
  })

  render(order)
}
