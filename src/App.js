import './App.css';
import Image from './Image';
import robin from './images/robin.jpg';
import cyborg from './images/cyborg.jpg';
import beastboy from './images/beastboy.jpg';
import raven from './images/raven.jpg';
import starfire from './images/starfire.jpg';


function App() {
  return (
    <div className="App">
      <h1>Teen Titan Characters</h1>

      <div className="imageContainer">
      <Image src={robin} width="200"/>
      <Image src={cyborg} width="200"/>
      <Image src={beastboy} width="200"/>
      <Image src={raven} width="200"/>
      <Image src={starfire} width="200"/>
      </div>

    </div>
  );
}

export default App;
