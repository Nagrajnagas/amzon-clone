import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

import AmazonStore from './Store/Store'

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path='/' element={<AmazonStore/>} />
      </Routes>
    </Router>
  )
}

export default App
