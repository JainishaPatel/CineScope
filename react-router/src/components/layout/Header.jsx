import { NavLink } from "react-router-dom";

export const Header = () => {
    const isActiveFunc = ({ isActive }) =>
        isActive ? "nav-link active" : "nav-link";
    return (
        <>
            <header>
                <section>
                    <div>
                        <p>Harry Potter</p>
                    </div>
                    <div>
                        <NavLink to="#">SignIn</NavLink>
                        <NavLink to="#">SignUp</NavLink>
                    </div>
                </section>

                {/* <div>
                    <div>
                        <NavLink to="">
                            <p></p>
                        </NavLink>
                    </div>
                </div> */}
                <nav>
                    <ul>
                        <li>
                            <NavLink to="/" className={isActiveFunc}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={isActiveFunc}>
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/movies" className={isActiveFunc}>
                                Movies
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact" className={isActiveFunc}>
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    );
};
