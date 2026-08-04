#!/bin/bash

# 1. Executa o build da aplicação (caso seu projeto utilize etapa de compilação)
npm run build

# 2. Prepara todos os arquivos modificados para serem salvos pelo Git
git add .

# 3. Solicita que você digite a mensagem do commit pelo terminal
echo "Digite a mensagem do commit:"
read message

# 4. Cria o commit localmente usando a mensagem que você digitou
git commit -m "$message"

# 5. Envia as alterações para o repositório remoto (GitHub)
git push origin master

# 6. Acessa o servidor via SSH com o usuário correto, entra na pasta do projeto,
# baixa o código atualizado, atualiza dependências e reinicia a API no PM2
ssh thiag@34.95.174.104 "cd ~/api && git pull origin master && npm install && pm2 restart api-alunos"

echo "Deploy finalizado com sucesso!"

# =====================================================================
# INSTRUÇÕES DE EXECUÇÃO (Para rodar no Git Bash do Windows):
# =====================================================================
#
# 👉 APENAS NA PRIMEIRA VEZ (para dar permissão de execução ao arquivo):
#    chmod +x deploy.sh
#
# 👉 NAS DEMAIS VEZES (para rodar o script e fazer o deploy):
#    ./deploy.sh
# =====================================================================
