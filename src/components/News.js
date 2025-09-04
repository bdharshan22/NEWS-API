import { useEffect, useState } from "react";
import NewsList from "./NewsList";

const News = ({ categories }) => {
  const [articles, setArticles] = useState([]);
  
  useEffect(() => {
    if (!categories) return;
    
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;

    fetch(url)
      .then(response => response.json())
      .then(data => setArticles(data.articles || []))
      .catch(err => console.error("Error in Data Fetching", err));
  }, [categories]);

  return (
    <div className="container-fluid">
      <h3 className='text-center mt-3' style={{fontWeight:'bold', fontStyle:'italic'}}>
        Latest <span style={{color:'green', fontStyle:'italic', fontWeight:'bold'}}>News</span> 
      </h3>
      
      <div className="d-flex flex-wrap justify-content-center gap-3 px-3 py-3">
        {articles.map((news, index) => (
          <NewsList 
            key={index} 
            title={news.title} 
            description={news.description}
            src={news.urlToImage}
            url={news.url} 
          />
        ))}
      </div>
    </div>
  );
};

export default News;
