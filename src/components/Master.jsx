import { Link,useLocation } from "react-router-dom"
import "../components/styles.css"

function Master(){
    const location = useLocation();
    return(
        <>
        <div className="head">
        <Link to="/" state={{course:"BCA"}}>Main</Link> 
        <Link to="/home" state={{course:"ECE"}}>Home</Link>
        <Link to="/contact" state={{course:"CSE"}}>Contact</Link>
        <Link to="/about" state={{course:"MCA"}}>About</Link>
        <br></br></div>
        <h1>This is the main page u know!!!!</h1>
        <input type="text" placeholder="Msg to destination page" name="textMsg"></input>    
        </>
    )
}

export default Master