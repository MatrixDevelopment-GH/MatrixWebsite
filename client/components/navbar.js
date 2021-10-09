import Link from "next/link";
import PropTypes from "prop-types";

const isLoggedin = (data) => {
    if (data == null || data.code === "DATA_NOT_RECEIVED") return false;
    return true;
}

function Navigation({ data }) {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary nav-fill w-100">
            <div className="container">
                <a className="navbar-brand" href="#"><img src="/public/images/vercel.svg" alt="Logo" className="img-fluid" /></a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item">
                            <a className="nav-link active" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Features</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">About Us</a>
                        </li>
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                View More
                            </a>
                            <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                <li><a className="dropdown-item" href="#">Web Development</a></li>
                                <li><a className="dropdown-item" href="#">Web Designing</a></li>
                                <li><a className="dropdown-item" href="#">Android Development</a></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Contact Us</a>
                        </li>
                    </ul>
                    <div className="d-flex">
                        <div className="dropdown">
                            <button className="btn btn-light dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                                Our Products
                            </button>
                            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                                <li><a className="dropdown-item" href="#">Product One</a></li>
                                <li><a className="dropdown-item" href="#">Product Two</a></li>
                                <li><a className="dropdown-item" href="#">Product Three</a></li>
                            </ul>
                        </div>
                        {isLoggedin() ? (
                            <p>{data.user.username}</p>
                        ) : (
                            <Link href="http://localhost:8080/api/v1/oauth/login"><button className="btn btn-light ms-3">Login</button></Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

Navigation.propTypes = {
    data: PropTypes.object.isRequired
}

export default Navigation;