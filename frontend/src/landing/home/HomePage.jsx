import Navbar from "../../Navbar";
import OpenAccount from "../../OpenAccount";
import Footer from "../../Footer";
import Award from "./Award";
import Education from "./Education";
import Hero from "./Hero";
import Pricing from "./Pricing";
import Stats from "./Stats";

export default function HomePage() {
    return (
        <>
            <Navbar/>
            <Hero />
            <Award />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount/>
            <Footer/> 
        </>

    );
}
