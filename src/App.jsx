import './App.css';
import './components/HelloWorld'
import HelloWorld from './components/HelloWorld';

function App() {

  const name = "matheus"

  const newName = name.toUpperCase()

  const soma = (a, b) => {
    return a+b 
  }

  const url = "https://placehold.co/400"

  return (
    <div className="App">
      <h1>Olá react!</h1>
      <p>Meu primeiro app</p>
      <p>Olá meu nome é {newName}</p>
      <p>Soma: {soma(1,2)}</p>
      <img src={url} alt="Minha imagem"/>

      <HelloWorld />
      
    </div>
  );
}

export default App;
