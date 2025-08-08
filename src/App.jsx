
import ArticleList from "./components/Article-liste";
import Footer from "./components/Footer";
import HeroSection from "./components/Hero-section";
import MyNavbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ArticleDetail from "./components/ArticleDetail"
import AjouterArticle from "./components/AjouterArticle";

const App = () => {
  return (
    <Router>
      <MyNavbar />
      <Routes>
        <Route path="/" element={
          <>
            <HeroSection />
          
            <ArticleList />
          </>
        } />
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/article/:id" element={<ArticleDetail />} />
        <Route path="/PublierArticle" element={<AjouterArticle />} />
       
       
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;