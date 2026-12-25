PERSONAL FINANCE PRO 7.0 — EDIÇÃO PARA PRODUÇÃO
Base: V7.0 TESTE aprovada por Rui. Revisão: cache v701-1.

ANTES DE ATUALIZAR
1. Na versão anterior, verifica se o PC e o iPhone mostram os mesmos saldos e movimentos.
2. Em Mais > Cópia de segurança, guarda um backup JSON. Se possível confirma que foi descarregado.
3. Guarda uma cópia dos ficheiros anteriores do repositório GitHub.
4. Não importes a demonstração fictícia nem o backup do modo de teste na versão real.

COMO ATUALIZAR
1. Extrai o ZIP.
2. No MESMO repositório GitHub Pages já usado pela aplicação pessoal, substitui os ficheiros
   index.html, manifest.json, sw.js e os quatro PNG incluídos, mantendo a estrutura e o endereço.
   Não cries outro repositório para esta atualização: a origem do navegador é relevante
   para guardar dados e autenticação. O README.md e TESTES.cjs são documentação e testes;
   não é necessário carregá-los para o site.
3. Confirma o commit e aguarda que a publicação do GitHub Pages termine.
4. No PC, abre o endereço de sempre e atualiza (Ctrl+F5, se necessário).
5. Aceda a Mais > Sincronização ou ao botão de sincronização no painel. Se necessário,
   entra com o mesmo email e palavra-passe da aplicação anterior.
6. Compara os saldos e movimentos com a cópia anterior. Atenção: a nova vista padrão é
   pessoal/familiar. Se havia contas MRC, o saldo total pessoal poderá ser diferente do
   antigo saldo global sem que se percam dados. A opção Mais > Consultar também histórico
   MRC permite consultar todos os dados para comparação.
7. No iPhone, fecha a aplicação e reabre-a; se continuar a mostrar a versão antiga,
   recarrega o endereço original no Safari. Verifica os mesmos saldos e a sincronização.

PRECAUÇÕES
- Esta edição ativa o Firebase original em HTTPS e usa as chaves e coleções de dados
  habituais. Mantém o UID da conta existente; não mudou a configuração Firebase, o
  algoritmo de sincronização nem o formato de armazenamento.
- Abrir index.html diretamente no computador (file://), em localhost, em HTTP ou com
  ?teste=1 continua a ativar o modo de teste isolado. Se abrir o ZIP localmente não
  aparecerão os movimentos reais; é intencional. Não instale um atalho PWA a partir
  de um URL de teste esperando que o atalho fique sempre em teste.
- Se aparecer um diálogo de primeira sincronização ou os valores divergirem,
  não escolha substituir/restaurar dados de imediato: faça backup e confirme primeiro
  a conta e a origem da informação. Não pressione Reiniciar dados.
- As fixas automáticas continuam a utilizar o identificador por recorrência e mês.
  Agora também há uma verificação de mudança de dia enquanto a app está aberta
  e visível, a cada minuto. A app não executa débitos bancários reais.
- A previsão é o saldo atual menos as saídas previstas; as receitas futuras aparecem
  separadas. A aplicação oculta MRC por perfis/nomes/etiquetas, mas mantém todos os
  dados no backup. Contas mistas preservam os seus movimentos reais.

VALIDAÇÃO
- Testes offline sobre o código financeiro: saldos, transferências, cinco horizontes,
  fixas, cartões, classificação MRC, orçamento e dados intactos.
- Testes de débito automático: vencimento, frequência trimestral, fatura, despesas
  manuais, ocorrências futuras, marcações ignoradas e múltiplas execuções sem duplicação.
- Testes de seleção produção/teste e verificação da configuração, SDK, coleções e
  algoritmo de sincronização preservados. Sintaxe JavaScript e integridade ZIP verificadas.
- Execute os testes offline com Node.js 18+: node TESTES.cjs
- O utilizador validou a interface V7.0 de teste no PC. Esta revisão mantém a interface,
  com novo indicador de sincronização. Não se efetuou login real nem se escreveu no
  Firebase, não se publicou o GitHub e não se confirmou a sincronização real ou o Safari.
  A validação final deve ser feita nos dois dispositivos com backup disponível.

IDENTIDADE VISUAL PREMIUM RV
- Novos ícones verde-escuro/dourado com iniciais RV no canto superior direito, adaptados a PC e iPhone.
- Cache PWA renovada para os ícones. Código financeiro, configuração e manifest mantidos.
- Se o atalho antigo continuar com o ícone MRC, aguarde a atualização/reabra a aplicação;
  pode ser necessário recriar apenas o atalho depois de verificar os dados e a sincronização.
  Não limpe os dados do navegador.


CORREÇÃO DO ÍCONE RV – v3
Esta revisão mantém o mesmo ID do PWA, endereço, funcionamento, autenticação Firebase
e dados financeiros. Foram usados novos nomes de ficheiro para evitar reutilização
dos ícones antigos em cache. Publique TODOS os ficheiros desta pasta no repositório
original, incluindo os novos PNG e manifest-rv-v3.json. Não elimine ficheiros antigos.
Após a publicação, abra o endereço habitual e acrescente rv-premium-512-v3.png
para verificar se o novo logótipo RV está efetivamente publicado.
Recarregue no PC e no Safari. Um atalho já instalado pode manter o ícone antigo mesmo
com o novo manifesto. Se necessário, após confirmação da cópia de segurança JSON
e sincronização nos dois dispositivos, recrie apenas o atalho. Não limpe os dados do
navegador e não aceite opções para eliminar dados associados à aplicação.
A alteração não foi publicada ou testada no PC/iPhone reais.
