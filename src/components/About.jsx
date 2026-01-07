import { Link,useLocation } from "react-router-dom"
import "../components/styles.css"
function About(){
    const location = useLocation();
    return(
        <>
        <div className="head">
        <Link to="/" state={{course:"BCA"}}>Main</Link>
        <Link to="/home" state={{course:"ECE"}}>Home</Link>
        <Link to="/about" state={{course:"MCA"}}>About</Link>
        <Link to="/contact" state={{course:"CSE"}}>Contact</Link>
        <br></br>
        </div>
        <h1>This is the about page u know!!!!</h1>
        <p>Im belongs to --- {location.state?.course}</p>
               
        </>
    )
}

export default About