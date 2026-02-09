Event Tracker - Mobile App

Este projeto foi desenvolvido como um desafio prático de Desenvolvimento de Sistemas Móveis no SENAI Fortaleza. A aplicação foca na implementação da "Tríade da Interatividade" (Entrada, Visualização e Feedback) utilizando o framework React Native.
 Objetivos Técnicos:

    Manipulação de Estado: Uso avançado de objetos complexos no useState.

    Componentização Modular: Divisão de responsabilidades entre interface e lógica.

    UX Mobile: Implementação de KeyboardAvoidingView e Modal para fluxos de usuário fluidos.

    Performance: Renderização otimizada com FlatList.

 Tecnologias e Ferramentas:

    Framework: React Native (Expo)

    Linguagem: JavaScript ES6+ (JSX)

    Estilização: StyleSheet API

    Feedback: Modal & Alert API

 Estrutura de Arquivos (Padrão SENAI):

O código foi organizado seguindo as boas práticas de separação de pastas para facilitar a manutenção:
Plaintext

/
┣ src/
┃ ┣ components/
┃ ┃ ┣ EventForm.jsx   # Inputs, Validação e Botão de Ação
┃ ┃ ┣ EventItem.jsx   # Layout dos itens da lista (Cards)
┃ ┃ ┗ EventModal.jsx  # Tela de detalhes (Imersão)
┃ ┗ App.jsx           # Componente Root (Estado Global)
┣ App.js              # Entry point (Importa o App.jsx)
┗ README.md           # Documentação do projeto

Documentação das Funcionalidades:
1. Entrada de Dados (EventForm.jsx)

    Validação: O sistema impede o cadastro se houver campos vazios, utilizando o método Object.values().some().

    Teclados: Configuração de keyboardType="numeric" para datas e autoCapitalize="words" para nomes, melhorando a velocidade de preenchimento.

2. Listagem Performática (App.jsx + EventItem.jsx):

    Utiliza FlatList para garantir que apenas os itens visíveis sejam renderizados, economizando memória do dispositivo.

    Uso de ListHeaderComponent para integrar o formulário ao scroll da lista, evitando conflitos de ScrollView.

3. Feedback e Detalhes (EventModal.jsx):

    O Modal é acionado via estado selectedEvent.

    Implementação de ScrollView dentro do Modal para garantir acessibilidade em textos de descrição longos.

Como Rodar o Projeto:

    Instale as dependências:
    Bash

    npm install

    Inicie o servidor do Expo:
    Bash

    npx expo start

    Escaneie o QR Code com o aplicativo Expo Go no seu Android ou iOS.

Desenvolvido por: Emmanuel Cordeiro Monte Unidade: SENAI Fortaleza Curso: Técnico em Desenvolvimento de Sistemas (Turma 2024.2) 