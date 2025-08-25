import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto] bg-white text-black">
      <Header />
        <main>
          <Hero />
        </main>
        <Footer />
    </div>
  );
}
export default App;
