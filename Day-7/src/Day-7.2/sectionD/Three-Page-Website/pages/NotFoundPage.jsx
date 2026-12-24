import { Link } from "react-router-dom"


function NotFoundPages() {
    return (
        <div>
            <h1>A 404 page.</h1>
            <p>The page you are looking for does not exist.</p>
            <Link to="/about">Go to the home page</Link>
        </div>
    )
}

export default NotFoundPages