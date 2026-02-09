import React, { useState } from 'react'; // Importa o núcleo do React e o Hook de estado
import { 
  SafeAreaView, // Garante que o conteúdo não fique sob entalhes (notches) ou barras do sistema
  FlatList, // Componente de lista otimizado para performance
  Alert, // API nativa para exibir caixas de diálogo de aviso
  KeyboardAvoidingView, // Faz a interface "subir" quando o teclado abre
  Platform, // Permite identificar se o app roda em iOS ou Android
  StyleSheet, // Criador de objetos de estilo com validação
  Text, // Componente básico para renderizar strings de texto
  View // Componente básico de container (equivalente a uma div)
} from 'react-native';

// Importação dos componentes criados em arquivos separados
import { EventForm } from './src/components/EventForm'; 
import { EventItem } from './src/components/EventItem';
import { EventModal } from './src/components/EventModal';

export default function App() { // Declaração da função principal do aplicativo
  // Define o estado da lista de eventos como um array vazio
  const [eventos, setEventos] = useState([]); 
  
  // Define o estado do formulário como um objeto com campos vazios
  const [form, setForm] = useState({ nome: '', data: '', responsavel: '', descricao: '' });
  
  // Define qual evento foi clicado para abrir no modal (inicia nulo)
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Função disparada ao clicar no botão de salvar
  const handleSave = () => {
    // Transforma os valores do objeto form em array e verifica se algum está vazio (removendo espaços)
    if (Object.values(form).some(t => !t.trim())) {
      // Exibe alerta se a validação falhar
      Alert.alert("Erro", "Preencha todos os campos obrigatórios!");
      return; // Interrompe a execução da função
    }

    // Cria um novo objeto copiando o form e adicionando um ID único baseado na data/hora
    const novo = { ...form, id: Date.now().toString() };
    
    // Atualiza a lista de eventos colocando o novo item no topo (spread operator)
    setEventos([novo, ...eventos]);
    
    // Reseta o estado do formulário para limpar os campos na tela
    setForm({ nome: '', data: '', responsavel: '', descricao: '' }); 
    
    // Exibe confirmação de sucesso para o usuário
    Alert.alert("Sucesso", "Evento cadastrado!");
  };

  return ( // Inicia a renderização visual do componente
    <SafeAreaView style={styles.safe}> 
      <KeyboardAvoidingView 
        // Define o comportamento do teclado: 'padding' é ideal para iOS, 'height' para Android
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{ flex: 1 }} // Ocupa todo o espaço disponível
      >
        <FlatList // Inicia a lista de alta performance
          data={eventos} // Define de onde vêm os dados
          keyExtractor={item => item.id} // Define qual campo é a chave única de cada item
          // Renderiza o formulário como cabeçalho da lista (ele rola junto com os itens)
          ListHeaderComponent={<EventForm form={form} setForm={setForm} onSave={handleSave} />}
          // Componente exibido apenas quando a lista de dados está vazia
          ListEmptyComponent={<Text style={styles.empty}>Nenhum evento por enquanto...</Text>}
          // Função que define como cada item da lista será desenhado
          renderItem={({ item }) => <EventItem item={item} onPress={setSelectedEvent} />}
          // Adiciona um espaçamento no final da lista para não colar na borda
          contentContainerStyle={{ paddingBottom: 40 }}
        />

        {/* Componente Modal que reage à mudança do estado selectedEvent */}
        <EventModal item={selectedEvent} onClose={() => setSelectedEvent(null)} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ // Objeto de estilos
  safe: { flex: 1, backgroundColor: '#F5F7FA' }, // Cor de fundo suave para o app
  empty: { textAlign: 'center', marginTop: 40, color: '#999', fontSize: 16 } // Estilo da msg vazia
});