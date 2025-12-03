const express = require('express')
require('dotenv').config()
const { initDb } = require('./config/db.config')
const authRouter = require('./routes/auth.routes')
const app = express()

app.use('/api/v1', authRouter)

const PORT = process.env.PORT || 7000

initDb();

app.listen(PORT, (err) => {
    if(err) {
        console.error('got error in assigning port', err);
        process.exit(1)
    }
    const uri = `http://localhost:${PORT}`
    console.log(`server got live at ${uri}`);

})