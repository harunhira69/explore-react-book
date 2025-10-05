const getStoreBook=()=>{
    const storeBookStr = localStorage.getItem('readlist');
    if(storeBookStr){
        const storeBookData = JSON.parse(storeBookStr);
        return storeBookData
    }
    else{
        return []
    }
}
const addStoreBook=(id)=>{
    const storeData = getStoreBook();
    if(storeData.includes(id)){
        alert('book already exist')
    }
    else{
        storeData.push(id);
        const data = JSON.stringify(storeData);
        localStorage.setItem('readlist',data)

    }
}
export {addStoreBook,getStoreBook}