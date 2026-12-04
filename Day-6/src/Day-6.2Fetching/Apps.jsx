// import SectionC from "./SectionC"

// import Products from "./MCQ"
import External from "./SectionD"
import App from "./Service Layer Refactor/Apps"
import "./Style.css"


function Apps() {
  return (
    <div>
        <h1 className="title-target">Fetching Data</h1>
        <External/>
        <App/>
        {/* <Products category="beauty"/> */}
    </div>
  )
}

export default Apps