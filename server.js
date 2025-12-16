import express from 'express';
import {MongoClient, ObjectId} from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017';

let db = null; 
let alunos = null
let cursos = null;

async function startServer() {
  const client = new MongoClient(mongoUri);
    await client.connect();
    db = client.db("academicso");
    alunos = db.collection('alunos');
    cursos = db.collection('cursos');
    console.log('Connected to MongoDB');
  app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
}



await startServer();


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/alunos', async (req, res) => {
    try {
        const todosalunos = await alunos.find().toArray();
        //console.log(todosalunos);
        res.json(todosalunos);
    } catch (error) {
        console.error('Error fetching alunos:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.delete('/alunos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);
        const result = await alunos.findOneAndDelete({ _id: new ObjectId(id) });
        console.log(result);
        if (result) {
            res.json(result);
        } else {
            res.status(404).json({ error: 'Aluno not found' });
        }
    } catch (error) {
        console.error('Error fetching alunos:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
