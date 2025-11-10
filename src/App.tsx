import Footer from './components/Footer';
import Footer1 from './components/Footer1';
import TabbedWindow from './components/Tabbed';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <TabbedWindow />
     {/* <Footer /> */}
     <Footer1 />
    </div>
  );
}

export default App;
