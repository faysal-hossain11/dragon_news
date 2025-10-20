import React from 'react';
import { createBrowserRouter } from 'react-router';
import HomeLayout from '../Layout/HomeLayout';
import NotFound from '../pages/NotFound';
import Home from '../pages/Home';
import CategoryNews from '../pages/CategoryNews';

const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayout,
        children: [
            {
                path: "",
                Component: Home
            },
            {
                path: "/category/:id",
                Component: CategoryNews,
                loader: () => fetch('/news.json')
            }
        ]
    },
    {
        path: '*',
        Component: NotFound
    }
])

export default router;