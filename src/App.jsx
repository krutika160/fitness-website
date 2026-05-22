import React from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Trainers from './components/Trainer/Trainers';
import Counter from './components/Counter/Counter';
import Features from './components/Features/Features';

function App() {
  return (
    <div>
      <Header />
      <div className='container'>
        <Features />
        <Trainers />
        <Counter />
      </div>
      <Footer />
    </div>
  );
}

export default App;