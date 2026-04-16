import { useEffect, useState } from "react"
import NewsItem from "./NewsItem"


export const NewsBoard = ({category}) => {
  const[articles,setArticals]=useState([])
useEffect(() => {
  let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=7b196ca123a5423e9c71f0db6f4c26b0`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log(data); // DEBUG
      setArticals(data.articles || []);
    })
    .catch(err => {
      console.error("API ERROR:", err);
      setArticals([]);
    });
}, [category]);
  return (
    <div>
      <h1 className="text-center">Latest<span className="badge bg-danger">News</span></h1>
    {Array.isArray(articles) && articles.map((news, index) => {
  return (
    <NewsItem
      key={index}
      title={news.title}
      description={news.description}
      url={news.url}
      src={news.urlToImage}
    />
  );
})}
    </div>
  )
}
export default NewsBoard
