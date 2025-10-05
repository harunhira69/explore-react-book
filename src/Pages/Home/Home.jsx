import React from 'react';
import Banner from '../../Component/Banner/Banner';
import { useLoaderData } from 'react-router';
import Book from '../Book/Book';
import Books from '../Books/Books';

const Home = () => {
    const data = useLoaderData();
    console.log(data)
    return (
        <div>
        <Banner></Banner>
        <Books data={data}></Books>
        </div>
    );
};

export default Home;