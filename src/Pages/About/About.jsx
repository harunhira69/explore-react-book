import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addStoreBook } from '../../utility/addToDb';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const About = () => {
    const {id} = useParams()
    const bookId = parseInt(id)
    const data = useLoaderData()
    const singleBook=data.find((book)=>book.bookId===bookId)
    console.log(singleBook)
    const {image,bookName,publisher,author}= singleBook
    const handleReadButton=(id)=>{
        MySwal.fire({
       title: <p>Hello World</p>,
      didOpen: () => {
    // `MySwal` is a subclass of `Swal` with all the same instance & static methods
       MySwal.showLoading()
      },
}).then(() => {
  return MySwal.fire(<p>Shorthand works too</p>)
})
        addStoreBook(id)
    }
    return (
        <div className='flex'>
         <div className='bg-gray-200 m-5 rounded-2xl'>
            <img className='w-[400px] h-[500px] p-5' src={image} alt="" />
         </div>
         <div>
            <h3 className='font-bold text-4xl'>{bookName}</h3>
            <p>by:{author}</p>
            <div className='border-b-2 border-gray-100'></div>
        
<button onClick={()=>handleReadButton(id)} className="btn btn-info m-2">Read</button>
<button className="btn btn-success m-2">Wishlist</button>
     
         </div>
       
        </div>
    );
};

export default About;