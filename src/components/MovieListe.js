import React from 'react'
import Cards from './Cards'

function MovieListe({movies,text,rate}) {
 console.log(movies)
  return (
    <>
    <div className='cards-container'>
        {movies.filter((el)=>el.name.toLowerCase().includes(text.toLowerCase()) && el.rating>=rate).map((el)=><Cards  el={el}/>)}

    </div>
    </>
  )
}

export default MovieListe; 