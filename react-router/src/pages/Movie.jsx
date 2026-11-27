import { useLoaderData } from "react-router-dom";
import { Card } from "../components/UI/Card";
export const Movie = ()=> {
    const moviesData = useLoaderData();
    console.log(moviesData);
    return (
        <ul className="movie-list">
            {
                moviesData.data.map((currMovie)=>(
                <Card key={currMovie.id} currMovie={currMovie}/>
            ))}  
        </ul>
    )
}