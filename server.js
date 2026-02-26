const express = require('express')
const axios = require('axios')

const app = express()

app.get('/test', (req, res) => {
  res.json({ status: "Dev server running" })
})

app.listen(3000, () => {
  console.log("Dev server running on port 3000")
})
