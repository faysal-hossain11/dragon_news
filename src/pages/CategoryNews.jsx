import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../components/NewsCard';

const CategoryNews = () => {
  const { id } = useParams();
  const allNews = useLoaderData();

  const [catetoryNews, setCategoryNews] = useState([]);

  useEffect(() => {

    if (parseInt(id) === 0) {
      setCategoryNews(allNews)
      return
    } else if (parseInt(id) === 1) {
      const filteredNews = allNews.filter((news) => news?.others?.is_today_pick === true)
      console.log("filter by is today pick", filteredNews);
      setCategoryNews(filteredNews)
    } else {
      const filteredNews = allNews.filter((news) => news?.category_id === parseInt(id));
      console.log("filter by category", filteredNews);
      setCategoryNews(filteredNews)
    }

  }, [allNews, id])

  return (
    <div>
      <h1 className='mh-5 font-semibold'>Total <span className='text-sky-400'>({catetoryNews.length})</span> News Found</h1>

      {/* news card component */}
      <div className='grid grid-cols-1 gap-5'>
        {catetoryNews.map((news) => {
          return (
            <div className='' key={news?.id}>
              <NewsCard news={news} />
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default CategoryNews;