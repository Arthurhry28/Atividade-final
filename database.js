const sqlite3 = require('sqlite3').verbose();

//criando e conectando no banco de dados
const db = new sqlite3.Database('./banco.sqlite', (err)=>{
    if(err){
        console.error(err.message)
    }else{
        console.log('Banco de dados conectado')
    }
})

//criando uma tabela no banco de dados
db.serialize(()=>{
    db.run(`CREATE TABLE IF NOT EXISTS tarefas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descricao TEXT,
        status TEXT DEFAULT 'pendente',
        prazo TEXT
        )
    `)
})

module.exports = db