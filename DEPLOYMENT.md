# Guia de Publicação - Site de Desenvolvedor Alexsandro Silva

## 📋 Informações do Site

- **Nome:** Alexsandro Silva - Desenvolvedor Full Stack
- **Domínio Manus:** `alexsandrosilva-dev.manus.space` (será gerado após publicação)
- **Tecnologias:** Node.js, Express, HTML5, CSS3
- **Arquivo app-ads.txt:** Incluído na raiz do site

## 🚀 Como Publicar

### Opção 1: Publicar no Manus (Recomendado)

1. **Acesse o painel Manus**
2. **Clique em "Novo Projeto"**
3. **Selecione "Website Estático"**
4. **Faça upload dos arquivos:**
   - `public/index.html`
   - `public/app-ads.txt`
   - `server.js`
   - `package.json`

5. **Defina as variáveis de ambiente:**
   - `PORT=3000`
   - `NODE_ENV=production`

6. **Clique em "Publicar"**

### Opção 2: Publicar em Outro Hosting

#### Heroku

```bash
# 1. Instale Heroku CLI
# 2. Faça login
heroku login

# 3. Crie novo app
heroku create seu-app-name

# 4. Deploy
git push heroku main

# 5. Abra no navegador
heroku open
```

#### Vercel

```bash
# 1. Instale Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Siga as instruções
```

#### AWS/DigitalOcean/Linode

1. Crie uma instância Ubuntu
2. Instale Node.js
3. Clone o repositório
4. Execute: `npm install && npm start`
5. Configure um reverse proxy (Nginx)
6. Configure SSL com Let's Encrypt

## 📄 Estrutura de Arquivos

```
alexsandrosilva-dev/
├── public/
│   ├── index.html          ← Página principal do site
│   └── app-ads.txt         ← Arquivo de validação AdMob
├── server.js               ← Servidor Express
├── package.json            ← Dependências
├── README.md               ← Documentação
├── DEPLOYMENT.md           ← Este arquivo
└── .env                    ← Variáveis de ambiente
```

## 🔗 URLs Importantes

Após publicação:

- **Site:** `https://alexsandrosilva-dev.manus.space`
- **app-ads.txt:** `https://alexsandrosilva-dev.manus.space/app-ads.txt`
- **API Health:** `https://alexsandrosilva-dev.manus.space/api/health`

## ✅ Checklist de Publicação

- [ ] Domínio confirmado
- [ ] Arquivo `app-ads.txt` acessível
- [ ] Logo carregando corretamente
- [ ] Links de navegação funcionando
- [ ] Formulário de contato testado
- [ ] Responsividade testada em mobile
- [ ] SSL/HTTPS ativado
- [ ] Validado no Google Play Console

## 🔧 Variáveis de Ambiente

```env
PORT=3000
NODE_ENV=production
```

## 📞 Próximas Etapas

1. **Publicar o site** usando um dos métodos acima
2. **Validar app-ads.txt** no Google Play Console
3. **Adicionar domínio customizado** (opcional)
4. **Configurar analytics** (Google Analytics, Hotjar, etc.)
5. **Adicionar mais projetos** ao portfólio

## 🆘 Troubleshooting

### Site não carrega

- Verifique se o servidor está rodando: `npm start`
- Verifique a porta: deve ser 3000
- Verifique logs: `npm start` e procure por erros

### app-ads.txt não encontrado

- Verifique se o arquivo existe em `public/app-ads.txt`
- Verifique se o servidor está servindo arquivos estáticos
- Teste: `curl https://seu-dominio.com/app-ads.txt`

### Logo não carrega

- Verifique a URL da imagem no código
- Verifique se a URL está acessível
- Verifique o console do navegador para erros

## 📚 Recursos Úteis

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Google Play Console](https://play.google.com/console)
- [app-ads.txt Specification](https://iabtechlab.com/ads-txt/)

## ✨ Pronto para Publicar!

Seu site está pronto para ser publicado. Siga as instruções acima e seu site de desenvolvedor estará online em minutos!
