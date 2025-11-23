import React from 'react'


function Search({searchTerm, setSearchTerm}) {
    
  return (
    <div className='text-light'>
      <form className="d-flex">
        <input className="form-search m-2 w-50" type="search" placeholder="Search thousand of movies" 
               value={searchTerm}
               onChange={(e)=>setSearchTerm(e.target.value)}/>
        <button className="btn btn-outline-light my-2" type="submit">Search</button>
      </form>
      </div>
  )
}

export default Search