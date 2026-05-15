import './CSS/App.css';
import buildings from './data.js';
import Table from './components/Table.js';

function App() {
  return (
    <div className="App">
       <h3>Самые известные достопримечательности</h3>
       <Table data={ buildings } amountRows="15" />
    </div>
  );
}

export default App;