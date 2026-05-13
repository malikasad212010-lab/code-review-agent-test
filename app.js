// feature test branch 
 const express = require('express')
const app = express()

app.get('/user', (req, res) => {
  const userId = req.query.id
  const query = "SELECT * FROM users WHERE id = " + userId
  db.query(query, (err, result) => {
    for(let i = 0; i < result.length; i++) {
      for(let j = 0; j < result.length; j++) {
        console.log(result[i])
      }
    }
    res.send(result)
  })
})

app.listen(3000)
