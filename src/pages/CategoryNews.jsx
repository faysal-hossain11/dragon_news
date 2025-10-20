import React, { useEffect } from 'react';
import { useLoaderData, useParams } from 'react-router';

const CategoryNews = () => {
    const {id} = useParams();
    const allNews = useLoaderData();
    

  useEffect(() => {
    const filteredNew = allNews.filter((news) => news?.category_id === parseInt(id));
    console.log(filteredNew);
    
  }, [allNews, id])
    
    return (
        <div>
            category news {id}
        </div>
    );
};

export default CategoryNews;