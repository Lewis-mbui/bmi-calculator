import logo from '../src/assets/images/logo.svg'

function App() {
  return (
    <>
      <header className="header">
        <div className="header__wrapper wrapper">
          <a href="/"><img src={logo} alt="Logo" /></a>
        </div>
      </header>
    </>
  );
}

export default App;
