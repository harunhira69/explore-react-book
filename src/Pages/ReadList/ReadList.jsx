import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoreBook } from '../../utility/addToDb';
import Book from '../Book/Book';


const ReadList = () => {
    const[readList,setReadList] = useState([])
    const [sort,setSort] = useState("");
    const data = useLoaderData()
    console.log(data)
    const handleSort=(type)=>{
        setSort(type)
        if(type==='pages'){
            const sortedByBook = [...readList].sort((a,b)=>a.totalPages-b.totalPages)
            setReadList(sortedByBook)
        }
                if(type==='ratings'){
            const sortedByBook = [...readList].sort((a,b)=>a.rating-b.rating)
            setReadList(sortedByBook)
        }
    }
    useEffect(()=>{
        const storeBookData = getStoreBook();
        const convertedStoreBook=storeBookData.map(id=>parseInt(id))
        const myReadList = data.filter(book=>convertedStoreBook.includes(book.bookId));
     setReadList(myReadList)

    },[])

  
    
    return (
        <div>
            <details className="dropdown">
  <summary className="btn m-1">Sort By:{sort?sort:""}</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort('pages')}>Pages</a></li>
    <li><a onClick={()=>handleSort('ratings')}>Rating</a></li>
  </ul>
</details>
            <Tabs>
    <TabList>
      <Tab>Read Book List</Tab>
      <Tab>My Wish List</Tab>
    </TabList>

    <TabPanel>
      <h2>Book I Read{readList.length}</h2>
      {
        readList.map(d=><Book key={d.bookId} singleBook={d} ></Book>)
      }
    </TabPanel>
    <TabPanel>
      <h2>My Wish List</h2>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default ReadList;
