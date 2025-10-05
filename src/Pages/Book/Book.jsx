
import React from 'react';
import { CiStar } from 'react-icons/ci';
import { Link } from 'react-router';

const Book = ({singleBook}) => {
    console.log(singleBook)
  const {bookId,bookName,author,image,rating,category,tags,yearOfPublishing,publisher
}= singleBook
    return (
<Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm border p-5">
  <figure className='p-3 bg-gray-100 w-2/3 mx-auto'>
    <img className='h-[166px]'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
<div className='flex justify-center gap-5'>
  {tags.map((tag)=><button className=''>{tag}</button>)}
</div>
    <h2 className="card-title">
    {bookName}
      <div className="badge badge-secondary">{yearOfPublishing
}</div>
    </h2>
    <p>Book by:{publisher}</p>
    <div className='border-dashed border-t-2'></div>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating} <CiStar></CiStar>
      </div>
    </div>
  </div>
</div>
</Link>
    );
};

export default Book;