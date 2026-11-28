exports.Books = (req,res)=>{
    res.json(Books)
}

exports.createPost =  async(req,res)=>{
    const Book = new Book(req.body)
     const saved = await Book.save()
     res.status(201).json(saved)
}

exports.UpdateBooks = async(req,res)=>{
    const {id}= req.params;
    try{
        const UpdatedBook = await book.findByIdAndUpdate(id,req.body,{new:true})
        if(!UpdatedBook){
            return res.status(404).send('book not found')
        }
        res.json(UpdatedBook)
    }catch(err){
        res.status(500).send('server error')

    }
}

exports.deleteBooks = async(req,res)=>{
    const {id}= req.params;
    try{
        const deleteBook = await book.findByIdAndDelete(id)
        if(!deleteBook){
            return res.status(404).send('book not found')
        }
        res.json(deleteBook)
    }catch(err){
        res.status(500).send('server error')

    }
}
