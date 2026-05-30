
// Importar o modulo express, que e um framework para criar APIs
const express = require('express')

// Importar o modulo cors para permitir requisições de diferentes origens
const cors = require('cors');

//Importar modulo mongoose para interagir com o banco de dados MongoDB
const mongoose = require('mongoose')
mongoose.connect('mongodb+srv://vh7070707_db_user:3vDrcj7dj77D9etv@exemplo.wdnnyuy.mongodb.net/plataforma')
.then(()=> console.log('Conectado ao MongoDB'))// Exibir uma mensagrm de sucesso ao conectar
.catch(error=> console.error('Erro ao conectar ao mongoDB', error)); //Exibir um mensagem de erro se a conexao falhar

//DEefinir o medelo de usuario no MongoDB
const usuarioSchema = new mongoose.Schema({
  nome_sobrenome: String,
  email: String,
  senha: String
})
// Criar um modelo chamado usuario a partir do esquema usuarioSchema
const usuario = mongoose.model("Usuario", usuarioSchema);

// Criar uma instancia do express para configurar a API
const app = express()

//usar o express.json() para analisa o corpo da requisição como JSON
app.use(express.json());

// Usar o cors() para permitir requisições de diferentes origens
app.use (cors());


// Defininr um endpoint POST em 'CADASTRO' para cadastrar novos usuarios 
app.post('cadastro', (req,res)=>{

  // Obter os dados do compo da requisição
  const{ nome_sobrenome, email, senha} = req.body;

  // Consutar o usuarioa pelo email no banco de dados 
    usuario.find0ne({ email})
    .then(emailExistente => {

      // Se ja existir um usuario com esse email, retorna erro
      if(emailExistente)
        return res.status(400).json({menssagem: "Email ja existente" });

        // Criar um novo usuário com os dados fornecidos
         const novoUsario = new usuario ({ nome_sobrenome, email, senha  });

        // Salvar o novo usuario no banco de dados
         novoUsario.save();
        
        // Retorna uma mensagem de sucesso
         return res.status(200).json({menssagem: "Usuario cadastrado com sucesso"});
    })
        .catch(error => {
         console.error('erro no cadastro', error);
         return res.status(500).json({menssagem: "Erro no servidor"});
        
      }); 
      });
// inicia o servidor na porta 3000
app.listen(3001, () => {
  console.log('API rodando no endereço http://localhost:3000 ' )
})
