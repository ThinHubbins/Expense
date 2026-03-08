import React, { useState } from 'react'
import Home from './Home'
import Navbar from './Navbar'
import './App.css'

const App = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <Navbar onAddTransaction={() => setShowForm(true)} />
      <Home showForm={showForm} setShowForm={setShowForm} />
    </div>
  );
}

export default App
