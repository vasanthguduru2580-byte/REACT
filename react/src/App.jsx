 import { DataProvider } from './Content'
import childA from './childA';
import './index.css'
function App() {
  return(
    <div className="app">
    <h1>Parent component</h1>
    <childA name="vasanth"/>
    
    </div>
  );
};
export default App;