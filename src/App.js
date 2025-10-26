import './App.css';
import Navbar from './navbar';
import Skills from './Skills';
import Home from './Home';
import Projects from './Projects';
import Contacts from './Contacts';
import About from './About';
import Footer from './footer';



function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="content">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contacts />
        <Footer />
      </div>
    </div>
  );
}

export default App;


