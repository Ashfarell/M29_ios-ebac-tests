## M29 - Testes iOS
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

## 🚀 M30 - CI com GitHub Actions + BrowserStack
## CI com GitHub Actions + BrowserStack

Este projeto demonstra a configuração de integração contínua (CI) utilizando GitHub Actions para execução de testes automatizados mobile com WebdriverIO e BrowserStack.

### 🔧 Tecnologias utilizadas
* WebdriverIO
* BrowserStack
* GitHub Actions

### 🚀 Pipeline
O pipeline é executado automaticamente a cada push na branch `modulo-30`, realizando:
* Instalação de dependências (`npm install`)
* Execução dos testes automatizados (`npx wdio run wdio.conf.js`)
* Integração com BrowserStack via variáveis de ambiente

### ⚠️ Observação
Os testes são executados corretamente no BrowserStack, porém falham na localização de elementos (ex: `~email`), pois não foi possível validar os seletores devido à ausência do Appium Inspector na versão gratuita (BrowserStack) e ambiente MacOS.
O objetivo do exercício foi demonstrar a configuração da pipeline e integração com Device Farm.

### 📌 Branch utilizada
modulo-30
