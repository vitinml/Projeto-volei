require('dotenv').config();
const fastify = require('fastify')({ logger: true });
const cors = require('@fastify/cors');

const PORT = process.env.PORT || 3000;

fastify.register(cors);

fastify.get('/health', async (request, reply) => {
  return reply.status(200).send({ status: 'ok', sistema: 'VolleyPro', versao: '1.0.0' });
});


let atletasElenco = [
  {
    id: 1,
    nome: "Douglas Souza",
    posicao: "Ponteiro",
    camisa: 14,
    pontos_ataque: 45,
    erros_ataque: 5,
    eficiencia_saque: "85%",
    localizacao_quadra: "Zona 4"
  },
  {
    id: 2,
    nome: "Bruninho",
    posicao: "Levantador",
    camisa: 1,
    pontos_ataque: 2,
    erros_ataque: 1,
    eficiencia_saque: "90%",
    localizacao_quadra: "Zona 1"
  }
];

async function volleyProRoutes(fastifyApp, options) {


  fastifyApp.post('/api/atletas', async (request, reply) => {
    const { nome, posicao, camisa, pontos_ataque, erros_ataque, eficiencia_saque, localizacao_quadra } = request.body || {};
    
    if (!nome || !posicao) {
      return reply.status(400).send({ erro: "Nome e Posição são obrigatórios." });
    }

    const novoAtleta = {
      id: atletasElenco.length + 1,
      nome,
      posicao,
      camisa: camisa || 0,
      pontos_ataque: pontos_ataque || 0,
      erros_ataque: erros_ataque || 0,
      eficiencia_saque: eficiencia_saque || "0%",
      localizacao_quadra: localizacao_quadra || "Banco"
    };

    atletasElenco.push(novoAtleta);
    return reply.status(201).send({
      mensagem: "Atleta integrado ao elenco com sucesso!",
      atleta: novoAtleta
    });
  });

  
  fastifyApp.get('/api/atletas', async (request, reply) => {
    return reply.status(200).send(atletasElenco);
  });

 
  fastifyApp.get('/api/atletas/:id', async (request, reply) => {
    const { id } = request.params;
    const atleta = atletasElenco.find(a => a.id === parseInt(id));

    if (!atleta) {
      return reply.status(404).send({ erro: "Atleta não encontrado no elenco atual." });
    }
    return reply.status(200).send(atleta);
  });

 
  fastifyApp.put('/api/atletas/:id', async (request, reply) => {
    const { id } = request.params;
    const { nome, posicao, camisa, pontos_ataque, erros_ataque, eficiencia_saque, localizacao_quadra } = request.body || {};

    const index = atletasElenco.findIndex(a => a.id === parseInt(id));

    if (index === -1) {
      return reply.status(404).send({ erro: "Atleta não localizado para atualização." });
    }

    atletasElenco[index] = {
      ...atletasElenco[index],
      nome: nome || atletasElenco[index].nome,
      posicao: posicao || atletasElenco[index].posicao,
      camisa: camisa || atletasElenco[index].camisa,
      pontos_ataque: pontos_ataque !== undefined ? pontos_ataque : atletasElenco[index].pontos_ataque,
      erros_ataque: erros_ataque !== undefined ? erros_ataque : atletasElenco[index].erros_ataque,
      eficiencia_saque: eficiencia_saque || atletasElenco[index].eficiencia_saque,
      localizacao_quadra: localizacao_quadra || atletasElenco[index].localizacao_quadra
    };

    return reply.status(200).send({
      mensagem: "Scout do atleta atualizado com sucesso.",
      atleta: atletasElenco[index]
    });
  });


  fastifyApp.delete('/api/atletas/:id', async (request, reply) => {
    const { id } = request.params;
    const index = atletasElenco.findIndex(a => a.id === parseInt(id));

    if (index === -1) {
      return reply.status(404).send({ erro: "Atleta não encontrado." });
    }

    const atletaRemovido = atletasElenco.splice(index, 1);
    return reply.status(200).send({
      mensagem: "Atleta removido do relatório técnico.",
      atleta: atletaRemovido[0]
    });
  });

  fastifyApp.post('/login', async (request, reply) => {
    return reply.status(200).send({ auth: true, perfil: "Treinador_Principal", token: "volleypro-scout-jwt-token" });
  });


  fastifyApp.post('/usuarios', async (request, reply) => {
    return reply.status(201).send({ mensagem: "Analista de Desempenho cadastrado com sucesso." });
  });

  fastifyApp.get('/produtos', async (request, reply) => {
    return reply.status(200).send(atletasElenco);
  });

  fastifyApp.post('/produtos', async (request, reply) => {
    return reply.status(201).send({ mensagem: "Atleta/Estatística cadastrada com sucesso." });
  });

  fastifyApp.put('/produtos/:id', async (request, reply) => {
    return reply.status(200).send({ mensagem: "Scout técnico do atleta atualizado." });
  });

  fastifyApp.delete('/produtos/:id', async (request, reply) => {
    return reply.status(200).send({ mensagem: "Atleta excluído do plantel." });
  });


  fastifyApp.post('/movimentacoes', async (request, reply) => {
    return reply.status(201).send({ mensagem: "Fundamento (Ação de Jogo) registrado no Scout com sucesso." });
  });
}

fastify.register(volleyProRoutes);


const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: '0.0.0.0' });
    fastify.log.info(`VolleyPro API rodando com sucesso na porta ${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();