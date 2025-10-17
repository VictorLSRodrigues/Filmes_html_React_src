import { useRef, useEffect, useState } from 'react'
import './App.css'
import api from './Api'

function App() {
  const [movies, setMovies] = useState([])

  const inputRef = useRef(null);


  async function mySubmitHandler(event) {
    event.preventDefault();
    const query = inputRef.current.value;
    console.log(query);

    try {
      const response = await api.get('/search/shows', {
        params: { q: query }
      });
      setMovies(response.data);
      console.log(response);
    } catch (e) {
      console.error("Execution error:" + e);
    }
  }

  useEffect(() => {
    inputRef.current.focus();

  });


  return (
    <>
      <h1>Filmes</h1>

      <form onSubmit={mySubmitHandler}>
        <input type="text" id="query" ref={inputRef} />
        <button type="submit">buscar</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Imagem</th>
            <th>Nome</th>
            <th>Estreia</th>
            <th>Termino</th>
            <th>Nota</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movies) => (
            <tr>
            <td>
            <a href={movies.show.url} target='_blank'>
              <img src={movies.show.image && movies.show.image.medium}width={50} />
              </a>
              </td> 
              <td>{movies.show.name}</td>
              <td>{movies.show.premiered}</td>
              <td>{movies.show.ended}</td>
              <td>{movies.show.rating.average}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App
