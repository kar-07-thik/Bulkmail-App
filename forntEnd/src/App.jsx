import Footer from "./components/Footer"
import Form from "./components/Form"
import Nav from "./components/Nav"
import Popbox from "./components/Popbox"
import ContextProvider from "./Context/ContextProvider"

const App = () => {
  return (
    <>
      <ContextProvider>
        <Popbox />
        <Nav />
        <Form />
        <Footer/>
      </ContextProvider>

    </>
  )
}
export default App