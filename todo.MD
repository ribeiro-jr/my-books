Pegar em tudo o que vimos até aqui, criar uma aplicação em que tudo é standalone, que deverá implementar:
- so aceder a área de "books" se estiver autenticado (autenticacao sem server, simples como fizemos até aqui), criar um Guard como fizemos nos nossos exemplos, criar uma função para saber se estamos autenticados ou nao. [feito]
- criar os serviços necessários, passa-los pela rota, ou como achar preferivel
- carregar todas as componentes por lazy loading [feito]
- em cada "Card" da lista, link para os detalhes do livro, através do titulo
- Usar resolvers para garantir que os dados do livro (detalhes) estajam carregados antes de visualizar os mesmo. [feito]
- criar um interceptor para simular um token de autenticação, para todas as chamadas http. [feito]
- acrescentar a cada "Card" da lista de livros um botao delete, para apagar o livro (so no cliente, nao há persistencia de dados) [feito] 

**** OPCIONAL ****
- acrescentar uma componente de filtros que permita filtrar os livros por " já lidos", e "não lidos" [feito]