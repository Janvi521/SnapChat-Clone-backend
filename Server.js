import express from 'express'
import mongoose from 'mongoose'
// import dotenv from 'dotenv'
// dotenv.config()

const app = express();

mongoose.connect('mongodb+srv://janvipatelntf_db_uer:fuH76nNSKSY87@cluster0.6a92ckk.monsgodb.net/?appName=Cluster0')
.then(()=>{
    console.log("data base is connencted ");
}).catch((err)=>{
    console.log("Data base not connected ",err)
})