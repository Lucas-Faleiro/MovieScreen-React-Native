const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZDQyOGU2ZmIwODhkMmFjOGU1Mjk3Nzc0M2ExMTNhZCIsIm5iZiI6MTc2NDA4OTMwNS45ODIsInN1YiI6IjY5MjVkZGQ5YzdmZTgzYzIwYzMwYzk1NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.28dKi0Qx-pUQsn8Tl-k_D7b9iP-77mk9DSVzq5ZNl5w'
    }
};


const getMovies = (page, query) => {
    if (query) {
        return fetch(`https://api.themoviedb.org/3/search/movie?query=${query}`, options)
        .then(response => response.json())
        .then(data => data)
        .catch(err => console.error(err));
    }

    return fetch(`https://api.themoviedb.org/3/movie/popular?page=${page}`, options)
        .then(response => response.json())
        .then(data => data)
        .catch(err => console.error(err));
}

export  { getMovies, options };