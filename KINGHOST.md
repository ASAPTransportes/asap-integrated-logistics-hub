# Publicação na KingHost

O envio usa os três Repository Secrets já cadastrados no GitHub: `FTP_SERVER`, `FTP_USERNAME` e `FTP_PASSWORD`. Não coloque suas credenciais no código ou no chat.

## Antes da primeira transferência

1. Confirme no painel da KingHost a pasta pública **como aparece para esse usuário FTP**. Não presuma `/www/`: o login pode já abrir dentro dela. A pasta deve terminar em `/`.
2. Confirme suporte a FTPS explícito na porta 21. O envio usa conexão protegida (ftps), mas com validação de certificado afrouxada (`security: loose`): a KingHost usa certificado compartilhado do cluster e a validação estrita recusava a conexão. Se a KingHost fornecer outra porta ou protocolo, confirme antes de executar.
3. Faça backup do site atual, incluindo o `.htaccess`. A publicação substitui arquivos de mesmo nome, inclusive `index.html` e `.htaccess`. Não apaga toda a pasta, mas futuras sincronizações podem remover arquivos controlados por esta publicação que deixaram de existir no projeto. Use uma pasta exclusiva para este site.
4. Em **Settings → Pages**, desative a publicação antiga do GitHub Pages. Não aponte o DNS para `github.io`. O domínio deve continuar apontando para a KingHost.

## Publicação automática

Cada alteração salva no Lovable chega ao GitHub e dispara **Publicar na KingHost** sozinha, enviando o site para a pasta `./` (o login FTP já abre na pasta pública). Mudanças só em textos de documentação (`.md`) não disparam envio.

Para reenviar manualmente: **Actions → Publicar na KingHost → Run workflow**. A pasta já vem como `./` e a simulação já vem desmarcada; marque a simulação apenas para testar sem alterar arquivos.

Depois de publicar, abra o domínio e uma página interna diretamente (por exemplo `/a-empresa`), atualize a página e confira imagens e navegação.

## Verificação de segurança no site publicado

Em 9 de dezembro de 2026 foi encontrado no site publicado um script de redirecionamento que **não faz parte do projeto**: ele abre um link encurtado externo (`ushort.company`) para quem acessa pelo celular ou por tela de toque. O arquivo gerado pela compilação do projeto não contém esse script, então ele foi acrescentado fora do envio — no arquivo do servidor ou por regra do próprio servidor.

Antes de publicar de novo:

1. Abra o gerenciador de arquivos da KingHost e confira `index.html` e `.htaccess` na pasta pública, comparando com o `index.html` gerado pela compilação.
2. Troque a senha do acesso por FTP usado nesta publicação.
3. Depois de publicar, abra o site pelo celular e confirme que o redirecionamento desapareceu.

## Notas

- As 40 fotos e marcas têm cópias em `public/media/`; o Vite resolve os ponteiros para `/media/` e inclui esses arquivos em `dist/`. A KingHost não depende dos endereços internos de imagens do Lovable. Ao adicionar ou substituir um ponteiro, inclua sua cópia de publicação; os testes interrompem o envio se faltar algum arquivo.
- O favicon usa o logo original da ASAP com proporções preservadas em `public/favicon.png`.

- Apenas os arquivos compilados em `dist/` são enviados, incluindo o `.htaccess` para páginas internas. O arquivo `CNAME` não é enviado e não configura o domínio na KingHost.
- A instalação de pacotes tenta primeiro a via reproduzível (`npm ci`). Se o arquivo de travas estiver dessincronizado, a publicação avisa e instala com `npm install` em vez de interromper. Depois disso, sincronize o arquivo de travas no Lovable para que a via reproduzível volte a ser usada.
- Um check verde de uma execução antiga do GitHub Pages não comprova publicação na KingHost.
- Se houver regras antigas de redirecionamento, PHP ou proteção no `.htaccess`, elas precisam ser conciliadas antes de substituir esse arquivo.
- Servidores sem Apache/mod_rewrite precisam de uma configuração equivalente de fallback; confirme a plataforma se links internos retornarem erro 404.