import logo from '../../src/assets/images/logo.svg'

const Header = () => {
  return (
    <header className="header">
      <div className="header__wrapper wrapper">
        <a href="/"><img src={logo} alt="Logo" /></a>
      </div>
    </header>
  )
}

export default Header