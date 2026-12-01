# OtterSynca — landing page

A nova landing page fica em `site/`. Os arquivos PHP da raiz continuam sendo o tema WordPress da loja Cyfer e não entram no deploy da landing page.

## Desenvolvimento

Requisito: Node.js 20+. Sem dependências de instalação.

```sh
npm run dev
npm run check
```

A prévia inicia em http://localhost:4173 com atualização automática; se ocupada, usa a próxima porta livre.

## Modelo de distribuição

- Free: gratuito pelo GitHub enquanto a submissão ao diretório WordPress é preparada. O site não afirma aprovação ou disponibilidade no diretório.
- Pro: qualquer contribuição no Buy Me a Coffee dá acesso ao add-on. O apoiador solicita acesso enviando o identificador da contribuição ou o e-mail usado para contato@cyfer.com.br. A equipe confere e envia o pacote e as instruções de ativação.
- A página não promete entrega automática, plano anual, número de sites, prazo de atendimento ou suporte vitalício.
- O código privado do Pro e os comprovantes dos apoiadores nunca entram neste repositório público.

## Deploy automático

Cada push em `main` que altera `site/` executa o workflow `publish-site.yml`. O Git subtree gera a branch `deploy-site`, contendo apenas os arquivos estáticos na raiz. O push é normal, sem force push.

No hPanel da hospedagem existente de ottersynca.com, conectar a instalação GitHub com permissão para este repositório e configurar:

- Repositório: fernandocyfer/ottersynca-theme
- Branch: deploy-site
- Destino: raiz pública de ottersynca.com
- Tipo: estático/PHP, sem build Node.js

Antes do primeiro deploy, preservar uma cópia dos arquivos públicos atuais e confirmar o domínio exato. O hPanel precisa mostrar a conexão ativa e o deploy automático habilitado. Autenticar o MCP não conclui esse vínculo.

A integração só está concluída quando a URL pública exibir a nova mensagem e os assets responderem com sucesso.

## WordPress Free e Pro

Os códigos ficam em seus repositórios próprios. A versão atual do add-on Pro ainda utiliza EDD para ativação; a entrega inicial deve incluir uma chave válida ou uma versão do add-on ajustada e testada para o novo modelo. Não basta enviar um ZIP que exige uma chave não fornecida.

## Estado verificado em 1 de dezembro de 2026

O hPanel confirmou implantação concluída em ottersynca.com/public_html a partir da branch deploy-site e informou que a implantação automática está ativada. HTML, CSS, JavaScript e ícone responderam com HTTP 200 em HTTPS. O backup anterior está preservado localmente na pasta de evidências da revisão.
