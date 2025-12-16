const showFilmsBtn = document.getElementById('show-films-btn')
const addFilmBtn = document.getElementById('add-film-btn')
const searchFilmBtn = document.getElementById('search-film-btn')
const markFilmBtn = document.getElementById('mark-film-btn')
const content = document.getElementById('content')

const movies = [
{ title: 'Inception', isAvailable: true },
{ title: 'The Dark Knight', isAvailable: true },
{ title: 'Avatar', isAvailable: false },
{ title: 'Titanic', isAvailable: true },
{ title: 'Avengers: Endgame', isAvailable: false },
]

function clearContent() {
  content.innerHTML = ''
}

function showFilms() {
  clearContent()

  const ul = document.createElement('ul')

  movies.forEach((movie, index) => {
    const li = document.createElement('li')

    li.innerHTML = `
      <span>
        <b>${movie.title}</b> — 
        ${movie.isAvailable ? 'Доступен' : 'Выдан'}
      </span>
      <span>
        <button class="edit-btn" onclick="editFilm(${index})">
          Редактировать
        </button>
        <button class="delete-btn" onclick="deleteFilm(${index})">
          Удалить
        </button>
      </span>
    `

    ul.appendChild(li)
  })

  content.appendChild(ul)
}

function addFilm() {
  clearContent()

  const input = document.createElement('input')
  input.placeholder = 'Название фильма'

  const btn = document.createElement('button')
  btn.textContent = 'Добавить'

  btn.onclick = () => {
    const title = input.value.trim()
    if (!title) return

    movies.push({
      title,
      isAvailable: true
    })

    showFilms()
  }

  content.append(input, btn)
}

function searchFilm() {
  clearContent()

  const input = document.createElement('input')
  input.placeholder = 'Введите название фильма'

  const btn = document.createElement('button')
  btn.textContent = 'Найти'

  btn.onclick = () => {
    clearContent()

    const value = input.value.toLowerCase()

    const foundMovies = movies.filter(movie =>
      movie.title.toLowerCase().includes(value)
    )

    if (foundMovies.length === 0) {
      content.textContent = 'Фильмы не найдены'
      return
    }

    const ul = document.createElement('ul')

    foundMovies.forEach(movie => {
      const li = document.createElement('li')
      li.textContent = `${movie.title} — ${movie.isAvailable ? 'Доступен' : 'Выдан'}`
      ul.appendChild(li)
    })

    content.appendChild(ul)
  }

  content.append(input, btn)
}

function markFilm() {
  clearContent()

  const input = document.createElement('input')
  input.placeholder = 'Название фильма'

  const btn = document.createElement('button')
  btn.textContent = 'Изменить статус'

  btn.onclick = () => {
    const movie = movies.find(
      m => m.title.toLowerCase() === input.value.toLowerCase()
    )

    if (!movie) {
      alert('Фильм не найден')
      return
    }

    movie.isAvailable = !movie.isAvailable
    showFilms()
  }

  content.append(input, btn)
}

function editFilm(index) {
  clearContent()

  const input = document.createElement('input')
  input.value = movies[index].title

  const btn = document.createElement('button')
  btn.textContent = 'Сохранить'

  btn.onclick = () => {
    const newTitle = input.value.trim()
    if (!newTitle) return

    movies[index].title = newTitle
    showFilms()
  }

  content.append(input, btn)
}

function deleteFilm(index) {
  movies.splice(index, 1)
  showFilms()
}

showFilmsBtn.onclick = showFilms
addFilmBtn.onclick = addFilm
searchFilmBtn.onclick = searchFilm
markFilmBtn.onclick = markFilm
