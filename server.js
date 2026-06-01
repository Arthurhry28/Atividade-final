const express = require('express')
const bodyParser = require('body-parser')
const db = require('./database')

const app = express()

app.use(bodyParser.json())

//listando todas as tarefas
app.get('/tarefas', (req, res)=>{
    db.all('SELECT * FROM tarefas', [], (err, rows)=>{
        if(err){
            return res.status(500).json({
                erro: err.message
            })
        }
        res.json(rows)
    })
})

//buscar por ID
app.get('/tarefas/:id', (req, res)=>{
    db.get('SELECT * FROM tarefas WHERE id = ?', [req.params.id], (err, rows)=>{
        if(err){
            return res.status(500).json({
                erro: err.message
            })
        }
        res.json(rows)
    })
})

//rota post para criar tarefas
app.post('/tarefas', (req, res)=>{
    const{titulo, descricao, status, prazo} = req.body
    db.run(`INSERT INTO tarefas 
        (titulo, descricao, status, prazo) 
        VALUES(?, ?, ?, ?)`, 
        [titulo, descricao, status, prazo],
        function(err){
            if(err){
                return res.status(500).json({
                    erro: err.message
                })
            }
            res.status(201).json({
                id: this.lastID
            })
        }
    )
})

//rota para atualizar as tarefas
app.put('/tarefas/:id', (req, res)=>{
    const{titulo, descricao, status, prazo} = req.body

    db.run(`
        UPDATE tarefas
        SET titulo=?,
            descricao=?,
            status=?,
            prazo=?
        WHERE id = ?`,
        [titulo, descricao, status, prazo, req.params.id],
        function(err){
            if(err){
                return res.status(500).json({
                    erro: err.message
                })
            }
            res.json({
                mensagem: 'tarefa atualizada'
            })
        }
    )
})

//rota delete para excluir tarefas
app.delete('/tarefas/:id', (req, res) => {

    db.run(
        'DELETE FROM tarefas WHERE id = ?',
        [req.params.id],
        function(err) {

            if(err) {
                return res.status(500).json({
                    erro: err.message
                })
            }
            res.json({
                mensagem: 'Tarefa removida'
            })
        }
    )
})

//listar a porta do servidor
app.listen(3000, ()=>{
    console.log('Servidor rodando na porta 3000')
})