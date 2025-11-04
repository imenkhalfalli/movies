import React from 'react'
import { useParams } from 'react-router-dom'
import ReactStars from 'react-stars'
function Trailer({movies}) {
  const params=useParams();
 console.log(params);
  
 const movie=movies.filter((el)=>el.name===params.name)[0];
 console.log(movie)  
 return (
    <div><h1>{movie.name}</h1>
    <img src={movie.posterurl}/>
    <p>{movie.description}</p>
     <ReactStars
            count={5}
            value={movie.rating}
            size={28}
            color2={'#ffd700'}
            edit={false}
          />
        </div>
  )
}

export default Trailer