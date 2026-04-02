 M29_Automação iOS - EBAC Store
 Descrição
Este projeto contém uma suíte de testes automatizados para o fluxo completo de compra no aplicativo EBAC Store (iOS), utilizando WebDriverIO e Appium.

 Fluxo automatizado
O teste cobre as seguintes etapas:
Login no aplicativo
Acesso à área de navegação (Browse)
Seleção de um produto
Adição do produto ao carrinho
Acesso ao carrinho
Início do checkout
Preenchimento de endereço
Finalização da compra

 Estrutura do projeto
O projeto foi estruturado utilizando o padrão Page Object, com separação por responsabilidades:
login.page.js
browse.page.js
product.page.js
cart.page.js
checkout.page.js
Os testes estão localizados em: test/specs/ios.checkout.spec.js

 Observação 
A execução dos testes não foi realizada localmente devido a limitações do ambiente.
Testes iOS com Appium requerem:
macOS
Xcode
Simulador iOS ou dispositivo físico
O ambiente SauceLab apresentava certa instabildiade (talvez relacionado ao meu ambiente), o que não me permitia executar os testes com qualidade.
Como este projeto foi desenvolvido em ambiente Windows, a suíte foi implementada e estruturada, porém não executada.
