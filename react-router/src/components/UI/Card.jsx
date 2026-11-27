import { NavLink } from "react-router-dom";
import "./Card.css";

export const Card = ({ currMovie }) => {
    const { id, poster, title, release_date } = currMovie;

    return (
        <li className="movie-card">
            <img src={poster} alt={title} />

            {/* <h4>{title}</h4> */}

            <p>
                Release Date:{" "}
                {new Date(release_date).toLocaleDateString("en-IN")}
            </p>

            <NavLink to={`/movies/${id}`}>
                <button>Watch Now</button>
            </NavLink>
        </li>
    );
};
