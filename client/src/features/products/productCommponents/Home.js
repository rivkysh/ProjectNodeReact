import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
export const HomePage = () => {
  const navigate=useNavigate()
    const cta=()=>{
       navigate("/Login")
    }
  return (
    <div className="homepage">
      <section className="hero">
        <div className="overlay">
          <h1>GreenGarden</h1>
          <p>רהיטי גן יוקרתיים ונעימים לקיץ מושלם 🌿</p>
          <Button className="cta-button" onClick={()=>cta()}>להרשמה והתחברות לאתר </Button>
        </div>
      </section>
      <footer className="footer">
        <p>GreenGarden © 2025 | כל הזכויות שמורות</p>
      </footer>
    </div>
  );
};

