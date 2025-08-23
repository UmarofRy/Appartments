
import Header from './Header'
import Main from './Asos'
import Footer from './Footer'


function Home({card, setCard}) {



  return (
    <div className="app-container">

      <Header card={card} setCard={setCard} />
      <Main card={card} setCard={setCard} />
      <Footer />
    </div>
  )
}

export default Home
