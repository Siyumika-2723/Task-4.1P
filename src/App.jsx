import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CardList from './components/CardList';
import SubscribeBar from './components/SubscribeBar';
import Footer from './components/Footer';
import articles from './data/articles';
import tutorials from './data/tutorials';


function App() {
  return (
    <>
      <Header />
      <Hero />
      <main>
        <section className="section">
          <h2>Featured Articles</h2>
          <CardList items={articles} />
        </section>
        <section className="section">
          <h2>Featured Tutorials</h2>
          <CardList items={tutorials} isTutorial />
        </section>
      </main>
      <SubscribeBar />
      <Footer />
    </>
  );
}

export default App;
