import Header from "./components/Header/Header";
import Examples from "./components/Examples/Examples";
import CoreConcepts from "./components/CoreConcepts/CoreConcepts";
function App() {
  return (
    <>
      <Header />
      <main>
        <CoreConcepts />
        <Examples />
      </main>
    </>
  );
}

export default App;
