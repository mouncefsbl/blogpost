import React from 'react';
import '../styles/HeroSection.css';
import img from "../assets/blog.jpeg"
const HeroSection = () => {
  return (
    <div className="hero">
      <div className="hero-text">
        <h1>Bienvenue sur SimpleBlog</h1>
        <p>Explorez une collection d’articles captivants qui éveillent la curiosité, motivent et apportent une touche d’inspiration à votre quotidien. Que vous soyez en quête de nouvelles idées ou de belles histoires à partager, vous êtes au bon endroit.</p>
        
      </div>
      <div className="hero-image">
        <img src={img} alt="Blog" />
      </div>
    </div>
  );
};

export default HeroSection;
