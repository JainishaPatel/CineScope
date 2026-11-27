import "./About.css";
export const About = () => {
    return (
        <main className="about-page">
            <section className="about-section">
                <div className="about-content">
                    <span className="about-tag">About Us</span>

                    <h1>
                        Welcome to the
                        <span> Wizarding World</span>
                    </h1>

                    <p>
                        This website is dedicated to exploring the magical world
                        of Harry Potter. Discover movies, learn about their
                        stories, and relive unforgettable adventures from the
                        wizarding universe.
                    </p>

                    <p>
                        From Hogwarts to the magical adventures of Harry, Ron,
                        and Hermione, explore everything that makes this world
                        special.
                    </p>
                </div>

                <div className="about-info">
                    <h2>Our Collection</h2>

                    <div className="about-features">
                        <div>
                            <h3>Movies</h3>
                            <p>Explore the Harry Potter movie collection.</p>
                        </div>

                        <div>
                            <h3>Stories</h3>
                            <p>Discover magical stories and adventures.</p>
                        </div>

                        <div>
                            <h3>Details</h3>
                            <p>Learn about movie releases and information.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};
