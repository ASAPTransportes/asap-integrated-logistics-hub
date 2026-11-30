# Publicação na KingHost

O envio usa os três Repository Secrets já cadastrados no GitHub: `FTP_SERVER`, `FTP_USERNAME` e `FTP_PASSWORD`. Não coloque suas credenciais no código ou no chat.

## Antes da primeira transferência

1. Confirme no painel da KingHost a pasta pública **como aparece para esse usuário FTP**. Não presuma `/www/`: o login pode já abrir dentro dela. A pasta deve terminar em `/`.
2. Confirme suporte a FTPS explícito na porta 21. O envio usa conexão protegida (ftps), mas com validação de certificado afrouxada (`security: loose`): a KingHost usa certificado compartilhado do cluster e a validação estrita recusava a conexão. Se a KingHost fornecer outra porta ou protocolo, confirme antes de executar.
3. Faça backup do site atual, incluindo o `.htaccess`. A publicação substitui arquivos de mesmo nome, inclusive `index.html` e `.htaccess`. Não apaga toda a pasta, mas futuras sincronizações podem remover arquivos controlados por esta publicação que deixaram de existir no projeto. Use uma pasta exclusiva para este site.
4. Em **Settings → Pages**, desative a publicação antiga do GitHub Pages. Não aponte o DNS para `github.io`. O domínio deve continuar apontando para a KingHost.

## Simular e publicar

1. Aguarde esta alteração aparecer no GitHub.
2. Abra **Actions → Publicar na KingHost → Run workflow** e selecione `main`.
3. Neste FTP, o login já abre na pasta pública: informe **`./`**, não `www/`. Mantenha **Simular sem alterar arquivos** marcado e execute.
4. Confira o resultado. Uma simulação bem-sucedida não publica o site.
5. Após confirmar pasta, conexão e backup, repita e desmarque a simulação para enviar os arquivos.
6. Abra o domínio e uma página interna diretamente (por exemplo `/a-empresa`), atualize a página e confira imagens e navegação.

O envio é manual nesta etapa: salvar mudanças no Lovable não sobrescreve a hospedagem automaticamente. A automação em cada atualização pode ser ativada depois da primeira transferência validada.

## Notas

- As 40 fotos e marcas têm cópias em `public/media/`; o Vite resolve os ponteiros para `/media/` e inclui esses arquivos em `dist/`. A KingHost não depende dos endereços internos de imagens do Lovable. Ao adicionar ou substituir um ponteiro, inclua sua cópia de publicação; os testes interrompem o envio se faltar algum arquivo.
- O favicon usa o logo original da ASAP com proporções preservadas em `public/favicon.png`.

- Apenas os arquivos compilados em `dist/` são enviados, incluindo o `.htaccess` para páginas internas. O arquivo `CNAME` não é enviado e não configura o domínio na KingHost.
- A instalação de pacotes tenta primeiro a via reproduzível (`npm ci`). Se o arquivo de travas estiver dessincronizado, a publicação avisa e instala com `npm install` em vez de interromper. Depois disso, sincronize o arquivo de travas no Lovable para que a via reproduzível volte a ser usada.
- Um check verde de uma execução antiga do GitHub Pages não comprova publicação na KingHost.
- Se houver regras antigas de redirecionamento, PHP ou proteção no `.htaccess`, elas precisam ser conciliadas antes de substituir esse arquivo.
- Servidores sem Apache/mod_rewrite precisam de uma configuração equivalente de fallback; confirme a plataforma se links internos retornarem erro 404.