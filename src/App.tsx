import Hero from "./components/Hero";
import Counter from "./components/Counter";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import Reasons from "./components/Reasons";
import Finale from "./components/Finale";
import ScratchMemory from "./components/ScratchMemory";
import FallingHearts from "./components/FallingHearts";
import BackgroundMusic from "./components/BackgroundMusic";
import PrizeWheel from "./components/PrizeWheel";
import FlowersOnTap from "./components/FlowersOnTap";

export default function App() {
  return (
    <>
       <BackgroundMusic />
      <FallingHearts />
      <Hero />
      <ScratchMemory />
      <Counter />
      <Timeline />
      <Gallery />
      <Letter />
      <Reasons /> 
      <PrizeWheel />
      <FlowersOnTap />
      <Finale />
    </>
  );
}
