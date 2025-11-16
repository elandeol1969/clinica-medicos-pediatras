# Página Front-end - Lista de Médicos

Esta é uma página estática que consome a API em `https://api-medicos-olkt.onrender.com/medicos` para listar médicos (campos: `nome`, `telefone`, `email`, `descricao`).

Arquivos principais:
- `index.html` — página principal
- `styles.css` — estilos
- `app.js` — lógica para buscar a API e popular a tabela

Como executar (modo rápido):
1. Abra `index.html` diretamente no navegador (duplo-clique). Em muitos casos funcionará.

Se você encontrar problemas de CORS (erro no console do navegador impedindo a requisição):
- Sirva a pasta localmente com um servidor estático e abra `http://localhost:8000`:

PowerShell (Windows):
```powershell
# entre na pasta 'pagina_front_end' e execute:
python -m http.server 8000
# ou, se estiver usando Python 3 com comando diferente:
py -3 -m http.server 8000
```

- Em seguida abra `http://localhost:8000` no navegador.

Observações:
- Se a API estiver inacessível, a página exibirá uma mensagem de erro.
- Os campos exibidos usam nomes comuns (`nome`, `telefone`, `email`, `descricao`). Se a API usar nomes diferentes, o `app.js` tenta alguns mapeamentos básicos.

Quer que eu também crie uma versão com filtragem/busca ou export CSV?