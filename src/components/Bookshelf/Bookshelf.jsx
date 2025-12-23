
import{ useState} from 'react'



function bookShelf(){
  
  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ]);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: ''
  })
  
  const [allBooks, setAllBooks] = useState([])
  
  // const [newBook , setNewBook] =useState([{title:'', author:''}])
  function handleSubmit(event){
      event.preventDefault() //disables refresh for the form
  
     const  newBook = {
        title: formData.title,
        author: formData.author
      }
  
      setAllBooks([...allBooks,newBook])
  
      setFormData({
      title: '',
      author: ''
                })
  }

function handleInputChange(event){ 
console.log(event.target.value);   
formData[event.target.name]
    setFormData({...formData, [event.target.name]: event.target.value})
  }




  return (
        <>
          <div className="bookshelfDiv">
           <div className="formDiv">
             <h3>Add a Book</h3>
              
              <form onSubmit={handleSubmit}>
                <lable htmlFor='title'>Title:</lable>
                <input name='title' onChange={handleInputChange} value={formData.title} id='title' type='text'/>

                <label htmlFor='author'>Auther:</label>
                <input name='author' onChange={handleInputChange} value={formData.author} id='author' type='text'/>

                <button>Add Book</button>
              </form>
           </div>
           <div className="bookCardsDiv">
              {allBooks.map((oneBook)=>
              <div>
              <p>Title: {oneBook.title}</p>
              <p>Auther:{oneBook.author}</p>
            </div>)}
           </div>
         </div>
        </>
)}

export default bookShelf;
