const express = require("express");
const cors = require('cors')
const app = express();
const db = require("./db");

app.use(cors())

app.use(express.json())

// Rota de saúde para verificar se o servidor está rodando
app.get("/health", async (req, res) => {
    try {
        await db.query("SELECT 1");
        return res.status(200).json({
            status: "ok",
            database: "Conectado"
        });
    } catch (err) {
        return res.status(500).json({
            status: "erro",
            database: "Desconectado",
            erro: err.message
        });
    }
});

// CREATE
app.post('/produtos', async (req, res) => {
    const {nome, preco, quantidade} = req.body;

    try {
        
        const [resultado] = await db.query("INSERT INTO produtos (nome, preco, quantidade) VALUES (?,?,?)", [nome, preco, quantidade])

        return res.status(201).json({
            id: resultado.insertId, nome, quantidade, preco
        })

    } catch (err) {
        return res.status(500).json({ erro: err.message})
    }
})

// READ
app.get("/produtos", async (req, res) => {
    try {
        
        const [produtos] = await db.query("SELECT * FROM produtos");
        return res.status(200).json(produtos);

    } catch (err) {
        return res.status(500).json({erro: err.message})
    }
})

// UPDATE
app.put("/produtos/:id", async (req, res) => {
    const { id } = req.params;
    const { nome, preco, quantidade } = req.body;

    try {

        const [resultado] = await db.query(
            "UPDATE produtos SET nome = ?, preco = ?, quantidade = ? WHERE id = ?",
            [nome, preco, quantidade, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                erro: "Produto não encontrado"
            });
        }

        return res.status(200).json({
            id,
            nome,
            preco,
            quantidade
        });

    } catch (err) {
        return res.status(500).json({
            erro: err.message
        });
    }
});

// DELETE
app.delete("/produtos/:id", async (req, res) => {
    const { id } = req.params;

    try {

        const [resultado] = await db.query(
            "DELETE FROM produtos WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                erro: "Produto não encontrado"
            });
        }

        return res.status(200).json({
            mensagem: "Produto deletado com sucesso"
        });

    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
});

app.listen(3000, () => {

    console.log(`http://localhost:3000/health`);
    console.log(`http://localhost:3000/produtos`);
    
});