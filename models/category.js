const mangoose = require('mongoose')

const categorySchema = new mangoose.Schema({
    categoryName: {
        type: String,
    },
    image: {
        type: String,
    },  
    publicId: {
        type: String,
    },  
})
module.exports = mangoose.model('Category', categorySchema)
     
 


