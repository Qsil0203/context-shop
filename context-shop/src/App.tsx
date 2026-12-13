import {Header} from './components/Header.tsx'
import {ProductList} from './components/ProductList.tsx'
import {Cart} from './components/Cart.tsx'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <ProductList />
        <Cart />
      </main>
    </>
  )
}

export default App
