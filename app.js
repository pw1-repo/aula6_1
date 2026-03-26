import express from 'express'
const app = express()
const port = 3000

app.use((req, res, next) => {
    const url = req.url
    const ts = new Date().toISOString()
    const met = req.method
    console.log(`${url} acessado em  ${ts} via ${met}`)
    next()
})

app.get('/', (req, res) => {
    res.send('index')
})

app.get('/about/', (req, res) => {
    res.send(`<h1>${req.url}</h1>`)
})

app.post('/data/', (req, res) => {
    res.json()
})

app.get('/users/', (req, res) => {
    res.redirect('/users/signup/')
})

app.get('/users/:userid', (req, res) => {
    res.send(`<h1>Hello, ${req.params.userid}!!!</h1>`)
})

app.get('/users/signin', (req, res) => {
    res.send(`<h1>My Form to /users/:userid</h1>`)
})

app.get('/*splat', (req, res) => {
    res.status(404).send('<h1>Erro 404</h1>')
})

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`)
})