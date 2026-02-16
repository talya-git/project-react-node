const mongoose = require('mongoose')

const conectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URI)
        console.log('MongoDB Connected successfully! 🚀'); 
    } catch (err) {
        console.error("****error to DB****\n" + err)
    }
}
module.exports = conectDB