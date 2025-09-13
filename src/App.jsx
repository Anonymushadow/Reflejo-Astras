import { Home } from "@pages/Home/Home";
import { Navbar } from "@components/layout/Navbar/Navbar";
import { Footer } from "@components/layout/Footer/Footer";

function App() {

  return (
    <div className="content__container">
      <Navbar />
      <Home />
      <Footer />
    </div>
  )
}

export default App
