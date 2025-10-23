import express from 'express'
import {UserApp} from './Routes/UserRoutes.js'
import {ProductApp} from './Routes/ProductsRoutes.js'
const port = 8000;

const app = express();
app.use(express.json())


app.listen(port,()=>{
    console.log(`Listening to the port number ${port}`);
})

// if path user-api
app.use('/user-api',UserApp)
// if path product-api
app.use('/product-api',ProductApp)