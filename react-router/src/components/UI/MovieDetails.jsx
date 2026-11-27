import { useLoaderData, useNavigate } from "react-router-dom";
import "./MovieDetails.css";

export const MovieDetails = () => {
    const navigate = useNavigate();
    const handleBack = () => navigate(-1);
    const movieDetails = useLoaderData();
    console.log(movieDetails);
    const {
        poster,
        release_date,
        title,
        rating,
        running_time,
        trailer,
        summary,
    } = movieDetails.data;

    const totalMinutes = Number(running_time.replace("minutes", "").trim());

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    const formattedTime = `${hours}hr ${minutes}min`;

    return (
        <div className="movie-details">
            <img src={poster} alt={title} />

            <div>
                <h1>{title}</h1>

                <p>
                    Release Date:{" "}
                    {new Date(release_date).toLocaleDateString("en-IN")}
                </p>

                <p>Rating: {rating}</p>

                <p>Running Time: {formattedTime}</p>

                <p>{summary}</p>

                <a href={trailer} target="_blank" rel="noreferrer">
                    Watch Trailer
                </a>

                <button onClick={handleBack}>Go Back</button>
            </div>
        </div>
    );
};
