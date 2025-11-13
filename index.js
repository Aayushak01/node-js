// console.log("Learning Backend");

require('dotenv').config()
const express = require('express')
// import express from "express"
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req,res) => {
    res.send('aayushak01')
})

app.get('/login', (req,res) => {
    res.send('<h1>please login at twitter</h1>')
})

app.get('/youtube', (req,res) => {
    res.send('<h2>Leanring node backend</h2>')
})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})
