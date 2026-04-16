import { useState , useEffect} from 'react'

function App() {

  const initialFilms =  [
    { title: 'Inception', genre: 'Fantascienza' },
    { title: 'Il Padrino', genre: 'Thriller' },
    { title: 'Titanic', genre: 'Romantico' },
    { title: 'Batman', genre: 'Azione' },
    { title: 'Interstellar', genre: 'Fantascienza' },
    { title: 'Pulp Fiction', genre: 'Thriller' },
  ]


  const [films,setFilms] = useState(initialFilms);
  const [filteredFilms,setFilderedFilms] = useState(films);
  const [search,setSearch] = useState("");
  //const [newFilm,setNewFilm] = useState("");

  useEffect(() => {
    setFilderedFilms(films.filter(film => {
      return film.genre.toLowerCase().includes(search.toLowerCase()) || search.includes("tutti")
    }))
  },[search,films])


  return (
    <>
        <div className='w-[80%] mx-auto mt-6 border border-slate-300 rounded-md shadow-sm'>
          <h1 className='text-center py-4 text-[25px]'>FILMS</h1>

          
          <select className=' w-[85%] ml-[7.5%] my-4 pl-2 border border-slate-300 rounded-md shadow-sm py-2' name="" id="" aria-placeholder='genere'
            onChange={e => setSearch(e.target.value)}
          >
            <option value="tutti">tutti i film</option>
            <option value="fantascienza">Fantascienza</option>
            <option value="thriller">Thriller</option>
            <option value="romantico">Romantico</option>
            <option value="azione">Azione</option>
          </select>
           
          <div className=''>
            <ul>
              {filteredFilms.map((film,i) => (
                <li key={i} className='border-t pl-3 py-3 border-slate-300'>
                  {film.title} - {film.genre}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {
          /*
        <form className='w-[80%] mx-auto' >
          <div className='flex border border-slate-300 rounded-md justify-between mt-4 shadow-sm'>
            <input type="text" className='w-[85%] pl-2' placeholder='cosa devi fare ?'  />
            <button className='w-[15%] border border-black rounded-tr-md rounded-br-md px-2 py-2 hover:bg-slate-100'>aggiungi task</button>
          </div>
        </form>
        */
        }
        
    </>
  )
}

export default App
