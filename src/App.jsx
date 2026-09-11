import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

import { Navbar, Welcome, Dock, Home} from "#components"
import { Finder, Resume, Terminal, Safari, Text, Image, Contact } from "#windows"
import useWindowStore from "#store/window"

gsap.registerPlugin(Draggable);

const App = () => {
  const { imgWindows } = useWindowStore()

  return (
    <main>
      <Navbar />
      <Welcome />   
      <Dock/>

      <Terminal/>
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Contact />
      <Home />
      {imgWindows.map((w) => (
        <Image key={w.id} id={w.id} />
      ))}
    </main>
  );
};

export default App;