import { NavLink } from "react-router-dom";
import "./Home.css";

export const Home = () => {
    return (
        <main className="home-page">
            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-tag">
                        Welcome to the Wizarding World
                    </span>

                    <h1>
                        Discover the Magic of
                        <span> Harry Potter</span>
                    </h1>

                    <p>
                        Explore the magical world of Harry Potter. Discover
                        movies, unforgettable characters, and incredible
                        adventures.
                    </p>

                    <NavLink to="/movies" className="hero-btn">
                        Explore Movies
                    </NavLink>
                </div>
            </section>
        </main>
    );
};
