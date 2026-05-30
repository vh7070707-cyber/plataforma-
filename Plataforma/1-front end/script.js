        const { error } = require("console");

        //Buscar o elemento do formulario paara que agente tenha acesso aos dados 
        const formulario = document.getElementById("formulario-cadastro")
        //Adiciona  um "ouvinte" de evento para o "submit" do formulario 
        formulario.addEventListener("submit", (evento)=>{
            //Impede o comportamento padrão do formulario (recaregar a pagina )
            evento.preventDefault();
            //Extrair os valores dos campos  de entrada do formulario 
            const nome_sobrenome = evento.target.nome_sobrenome.value;
            const email = evento.target.email.value;
            const senha = evento.target.senha.value;
            //Criar um objeto javascript com os dados do formulario
            const dados = {
                nome: nome_sobrenome,
                email: email,
                senha:senha, 
            }
            //Converterb o objeto javascript em JSON
            const dadosJSON= JSON.stringify (dados);

            //Faz a requisição para o endpoint da API
            fetch("http://localhost:3000/cadastro",{   
                method: "POST", // Especifica o metodo HTTP como post
                headers: {
                    "content-type": " application/json" // Define o cabeçalhos Conteet-type como application/json
                },
                body: dadosJSON //enviar a string json como corpo da requisição
            })
            // Converter a resposta do servidor para o JSON
            .then(response => response.json()) 
            //Processa os dados recebidos do servidor 
            .then (data => {
                //Exibe um alerta com a mensagem recebida do servidor 
                alert(data,message);
                //Limpar os campos do formulario 
                evento.target.reset();
            })
            //Captura e trata erros durante a requisição
            .catch(error =>{
                //Exibe o erro no console do  navegador
                console.error("Erro ao enviar dados",error);
            });
            
        })