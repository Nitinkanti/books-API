const express = require ("express");
const app = express();
const PORT = 3000;

let books = [
    {id:1, title: "My Experiment With Truth", author: "Mahatma Gandhi"},
    {id:2, title: "Sambhog Se Samadhi", author: "Osho"},
    {id:3, title: "Karma", author: "Acharya Prashant"},
    {id:4, title: "Communist Manifesto", author: "Karl Marx"},
    {id:5, title: "Annakerinina", author: "Leo Tolstoy"},
    {id:6, title: "The Republic", author: "Plato"},
    {id:7, title: "The Myth Of Sisyphus", author: "Albert Camus"},
]

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("server is running");
})

app.get("/books",(req,res)=>{
    res.json(books);
})

app.post("/books",(req,res)=>{
    const {title,author} = req.body;
    const newbook = {
        id : books.length + 1,
         title,
         author
    }
    books.push(newbook)
    res.status(201).json(newbook)
})

app.put("/books/:id",(req,res)=>{
    const bookid = Number(req.params.id)
    const {title,author} = req.body
    const bookIndex = books.findIndex(b=>b.id===bookid)
    if(bookIndex == -1){
        return res.status(404).json({message:"book not found"})
    }
        
    books[bookIndex] = {id: bookid, title , author}
    res.json(books[bookIndex])
})

app.delete("/books/:id",(req,res)=>{
    const bookid = Number(req.params.id)
    const bookIndex = books.findIndex(b=> b.id === bookid)
    if(bookIndex == -1){
        return res.status(404).json("not found")
    }
    books.splice(bookIndex,1)
    res.json({message:"book deleted successfully" , book: bookIndex})
})

app.listen(PORT,()=>{
    console.log("server is running");
    
})