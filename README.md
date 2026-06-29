# VolleyPro — API de Análise de Desempenho e Scout de Voleibol

## Stack
| Camada | Tecnologia |
|---|---|
| Back-end | Java 17+ / Spring Boot 3.x |
| Banco de dados | PostgreSQL (ou MySQL) |
| Autenticação | JWT (JSON Web Token) |
| Criptografia de senha | BCrypt |
| Gerenciador de Dependências | Maven (`pom.xml`) |

## Como rodar a aplicação

### RF01 - Login
```

POST /login
{ 
  "email": "tecnico@volleypro.com", 
  "senha": "senhaCriptografada" 
}
```
### RF02 - Cadastro de Analista de Scout
```

POST /usuarios
{ 
  "nome": "Bernardinho", 
  "email": "bernardo@email.com", 
  "senha": "123456", 
  "perfil": "TREINADOR_PRINCIPAL" 
}
```
### RF03 - Cadastrar Atleta no Elenco
```

POST /api/inventario
{ 
  "nome": "Douglas Souza", 
  "posicao": "Ponteiro", 
  "camisa": 14, 
  "pontos_ataque": 45, 
  "erros_ataque": 5, 
  "eficiencia_saque": "85%", 
  "localizacao_quadra": "Zona 4" 
}
```
### RF04/05 - Registrar Ação de Jogo
```

POST /movimentacoes
{ 
  "id_atleta": 1, 
  "tipo_acao": "ATAQUE", 
  "resultado": "PONTO", 
  "quantidade": 1 
}
```