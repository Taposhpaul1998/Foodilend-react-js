import products from "../data/products.json";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Layout from "./Layout";
import { getItem, setItem } from "./utils/localStorage";

function App() {

  const storedProducts = getItem('products');

  if (!storedProducts) {
    setItem('products', products);
  }

  return (
    <>
      <Header />
      <Layout />
      <Footer />
    </>
  )
}

export default App
