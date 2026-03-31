import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import mainbackground from "./assets/mainbackground.png";
import aboutbg from "./assets/aboutbg.png";
import van1 from "./assets/van1.png";
import van2 from "./assets/van2.png";
import van3 from "./assets/van3.png";
import van4 from "./assets/van4.png";
import van5 from "./assets/van5.png";

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-10">
      <Link className="text-4xl font-bold" to={"/"}>#VANLIFE</Link>
      <div className="flex justify-between items-center gap-5 text-2xl text-slate-600">
        <Link to={"/about"}>About</Link>
        <Link to={"/vans"}>Vans</Link>
      </div>
    </nav>
  );
}

function MainSection() {
  return (
    <>
      <div className="py-10 px-18 pb-30 space-y-10 bg-cover bg-no-repeat bg-center" 
           style={{ backgroundImage: `url(${mainbackground})` }}>
        <div className="text-7xl text-white font-bold p-2">
          You got the travel plans, we got the travel vans.
        </div>
        <div className="text-2xl text-white">
          Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.
        </div>
        <Link className="text-3xl bg-[#FF8C38] p-5 w-5/6 text-white font-medium " to={"/vans"}>Find your van</Link>
      </div>
    </>
  )
}

function AboutSection() {
  return (
    <>
      <div>
        <div className="space-y-10">
          <img src={aboutbg} alt="About Hero Section Image" className="w-full h-96 object-cover"/>
          <div className="space-y-10 mx-20 m-10">
            <h2 className= "text-7xl font-bold p-2">
              Don't squeeze in a sedan when you could relax in a van.
            </h2>
            <p className="text-2xl">
              Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.(Hitch costs extra 😉) <br/> <br />

              Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.
            </p>
            <div className="flex flex-col items-start justify-center gap-10 p-10 bg-[#FFCC8D] rounded-md">
              <p className="text-4xl font-medium">
                Your destination is waiting. <br/>
                Your van is ready.
              </p>
              <Link className="text-2xl text-white bg-gray-950 text-center px-4 py-2 rounded-lg" to={"/vans"}>Explore our vans</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function VansSection() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Explore our van options</h2>

      {/* Filters */}
      <div className="mb-10 flex items-center space-x-4">
        <button className="bg-orange-100 hover:bg-orange-200 text-orange-800 font-medium px-6 py-2 rounded-md transition-colors">Simple</button>
        <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-6 py-2 rounded-md transition-colors">Luxury</button>
        <button className="bg-green-100 hover:bg-green-200 text-green-800 font-medium px-6 py-2 rounded-md transition-colors">Rugged</button>
        <button className="underline text-gray-600 hover:text-gray-900 ml-4">Clear filters</button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

        {/* Card 1 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="h-87 w-full">
            <img src={van1} alt="Modest Explorer" className="w-full h-full object-cover" />
          </div>

          <div className="p-4 mt-2">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-gray-900">Modest Explorer</h3>
              <p className="text-xl font-semibold text-gray-900">$60<span className="font-normal text-base">/day</span></p>
            </div>
            <span className="bg-orange-100 text-orange-800 font-medium px-4 py-1.5 text-sm rounded-md inline-block">
              Simple
            </span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="h-87 w-full">
            <img src={van2} alt="Beach Bum" className="w-full h-full object-cover" />
          </div>

          <div className="p-4 mt-2">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-gray-900">Beach Bum</h3>
              <p className="text-xl font-semibold text-gray-900">$80<span className="font-normal text-base">/day</span></p>
            </div>
            <span className="bg-green-100 text-green-800 font-medium px-4 py-1.5 text-sm rounded-md inline-block">
              Rugged
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="h-87 w-full">
            <img src={van3} alt="Reliable Red" className="w-full h-full object-cover" />
          </div>

          <div className="p-4 mt-2">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-gray-900">Reliable Red</h3>
              <p className="text-xl font-semibold text-gray-900">$100<span className="font-normal text-base">/day</span></p>
            </div>
            <span className="bg-black text-white font-medium px-4 py-1.5 text-sm rounded-md inline-block">
              Luxury
            </span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="h-87 w-full">
            <img src={van1} alt="Dreamfinder" className="w-full h-full object-cover" />
          </div>

          <div className="p-4 mt-2">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-gray-900">Dreamfinder</h3>
              <p className="text-xl font-semibold text-gray-900">$65<span className="font-normal text-base">/day</span></p>
            </div>
            <span className="bg-orange-100 text-orange-800 font-medium px-4 py-1.5 text-sm rounded-md inline-block">
              Simple
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

function Footer(){
  return (
    <>
      <div className="bg-[#252525] text-2xl text-white opacity-98 w-full h-30 flex justify-center items-center">
        <p>Ⓒ 2022 #VANLIFE</p>
      </div>
    </>
  )
}

function Home(){
  return (
    <>
      <Navbar/>
      <MainSection/>
      <Footer />
    </>
  )
}

function About(){
  return (
    <>
      <Navbar/>
      <AboutSection/>
      <Footer />
    </>
  )
}

function Vans(){
  return (
    <>
      <Navbar />
      <VansSection />
      <Footer />
    </>
  )
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/vans" element={<Vans />}/>
      </Routes>
    </>
  );
}

export default App;
