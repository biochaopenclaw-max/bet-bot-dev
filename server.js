const express = require('express')
const axios = require('axios')
const config = require('./serv.json')

const app = express()

app.get('/test', (req, res) => {
  res.json({ status: "Dev server running" })
})

app.listen(config.port, config.host, () => {
  console.log(`Dev server running on http://${config.host}:${config.port}`)
})
