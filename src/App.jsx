import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import mainbackground from "./assets/mainbackground.png";
import aboutbg from "./assets/aboutbg.png";
import van1 from "../assets/van1.jpg";
import van2 from "../assets/van2.jpg";
import van3 from "../assets/van3.jpg";
import van4 from "../assets/van4.jpg";
import van5 from "../assets/van5.jpg";

function VansSection() {
  return (
    <div className="p-5">
      <h2 className="text-xl font-bold mb-4">Explore our van options</h2>

      {/* Filters */}
      <div className="mb-4 space-x-2">
        <button className="bg-gray-200 px-3 py-1 rounded">Simple</button>
        <button className="bg-gray-200 px-3 py-1 rounded">Luxury</button>
        <button className="bg-gray-200 px-3 py-1 rounded">Rugged</button>
        <button className="underline ml-2">Clear filters</button>
      </div>

      {/* Vans Grid */}
      <div className="grid grid-cols-2 gap-4">

        {/* 1 */}
        <div>
          <img src={van1} className="rounded" />
          <div className="flex justify-between mt-2">
            <p>Modest Explorer</p>
            <p>$60/day</p>
          </div>
          <span className="bg-orange-200 px-2 text-sm rounded">Simple</span>
        </div>

        {/* 2 */}
        <div>
          <img src={van2} className="rounded" />
          <div className="flex justify-between mt-2">
            <p>Beach Bum</p>
            <p>$80/day</p>
          </div>
          <span className="bg-green-200 px-2 text-sm rounded">Rugged</span>
        </div>

        {/* 3 */}
        <div>
          <img src={van3} className="rounded" />
          <div className="flex justify-between mt-2">
            <p>Reliable Red</p>
            <p>$100/day</p>
          </div>
          <span className="bg-black text-white px-2 text-sm rounded">Luxury</span>
        </div>

        {/* 4 */}
        <div>
          <img src={van4} className="rounded" />
          <div className="flex justify-between mt-2">
            <p>Dreamfinder</p>
            <p>$65/day</p>
          </div>
          <span className="bg-orange-200 px-2 text-sm rounded">Simple</span>
        </div>

        {/* 5 */}
        <div>
          <img src={van5} className="rounded" />
          <div className="flex justify-between mt-2">
            <p>Green Wonder</p>
            <p>$70/day</p>
          </div>
          <span className="bg-green-200 px-2 text-sm rounded">Rugged</span>
        </div>

      </div>
    </div>
  );
}


function Navbar() {
  return (
    <nav className="flex justify-between items-center p-10">
      <Link className="text-4xl font-bold" to={"/"}>#VANLIFE</Link>
      <div className="flex justify-between items-center gap-5 text-2xl text-slate-600">
        <Link to={"/about"}>About</Link>
        <Link >Vans</Link>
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
        <button className="text-3xl bg-[#FF8C38] p-5 w-5/6 text-white font-medium">Find your van</button>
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
              <button className="text-2xl text-white bg-gray-950 text-center px-4 py-2 rounded-lg">Explore our vans</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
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
