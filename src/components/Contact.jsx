import{Link,useLocation} from "react-router-dom";
import "./Contact.css";

const Contact = () => {
  const location = useLocation();
  return (
    <>
    <p>Im belongs to --- {location.state?.course}</p>
    <div className="contact-wrapper">

      <div className="contact-card">
        <h1>Get in Touch</h1>
        <p className="tagline">We’re excited to hear from you!</p>

        <form>
          <div className="group">
            <input type="text" required placeholder="Your Name" />
          </div>

          <div className="group">
            <input type="email" required placeholder="Your Email" />
          </div>

          <div className="group">
            <textarea required placeholder="Your Message"></textarea>
          </div>

          <button>Send Message 🚀</button>
        </form>
      </div>
      <img src="./mythical-dragon-beast-anime-style.jpg" alt="dragon" style={{ width: '200px', height: 'auto' }} />
      <h1>Name:Syed Muzaffar</h1>
      <h1>IdNo:2500030212</h1>
      </div>
      
      

    
    </>
  );
}
export default Contact;
