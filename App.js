import Header from './Header';
import Footer from './Footer';

function App() {
  return (
    <div>
      <Header title="Привет, мир React!" />
      <p>Это основной контент страницы. Здесь может быть любой текст.</p>
      <Footer copyrightText="© 2024 Моя компания" />
    </div>
  );
}

export default App;