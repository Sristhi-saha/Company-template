import "./slider.css"
import { useNavigate } from "react-router-dom";
export const Attach = () => {
    const navigate = useNavigate();
    const gotoProject = () => {
        navigate("/project");
    }

    return (
        <>
            <div className="min-attach">
                <div className="overlayy-attach"></div>
                {/* Your content here */}
               <div className="content-attch" style={{zIndex:100000}}>
                 <h2>We help to create visual strategies.</h2>
                <p>We help to create strategies, design & development.</p>
                <button className="check" onClick={() => {gotoProject()}}>View Project</button>
               </div>
            </div>
        </>
    )
}