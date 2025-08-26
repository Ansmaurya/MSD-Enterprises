import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Header from "./component/Header";
import Home from "./Pages/Home"
import Abouts from "./Pages/Abouts";
import Services from "./Pages/Services";
import Pricing from "./Pages/Pricing";
import Footer from "./component/Footer";
import Order from "./component/ContactForm";

function App() {
  return (
    <Router>
      <>
        <Header />

        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<Abouts/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/pricing" element={<Pricing/>} />
          <Route path="/order" element={<Order/>} />
        </Routes>
      </>
      <Footer/>
    </Router>
  );
}

export default App;
