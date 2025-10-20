import { Suspense, use } from "react";
import { NavLink } from "react-router";

const categoryPromise = fetch("/categories.json").then((res) => res.json());

const Category = () => {
  const allCategorys = use(categoryPromise);
  
  return (
    <div>
      <h1>All Categorys ({allCategorys.length})</h1>

        {allCategorys.map((category) => {
            return (
                <div className="" key={category?.id}>
                    <NavLink to={`category/${category?.id}`}>{category?.name}</NavLink>
                </div>
            )
        })}

    </div>

  );
};

export default Category;
