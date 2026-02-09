import React from 'react'; // Importa o React
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'; // Importa componentes UI

// Exporta o componente recebendo props do App.js
export const EventForm = ({ form, setForm, onSave }) => {
  
  // Função para atualizar apenas uma chave específica do objeto de estado
  const handleChange = (field, value) => {
    // Mantém o que já tinha no form e sobrescreve apenas o campo 'field'
    setForm({ ...form, [field]: value });
  };

  return ( // Estrutura do formulário
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Evento</Text>
      
      <TextInput // Campo Nome
        style={styles.input}
        placeholder="Nome do Evento"
        value={form.nome} // Valor ligado ao estado
        onChangeText={(v) => handleChange('nome', v)} // Atualiza estado ao digitar
        autoCapitalize="words" // Garante iniciais maiúsculas
      />
      
      <TextInput // Campo Data
        style={styles.input}
        placeholder="Data (DD/MM/AAAA)"
        value={form.data}
        onChangeText={(v) => handleChange('data', v)}
        keyboardType="numeric" // Força o teclado numérico
      />

      <TextInput // Campo Responsável
        style={styles.input}
        placeholder="Responsável"
        value={form.responsavel}
        onChangeText={(v) => handleChange('responsavel', v)}
      />

      <TextInput // Campo Descrição
        style={[styles.input, styles.textArea]} // Aplica dois estilos
        placeholder="Descrição do evento..."
        value={form.descricao}
        onChangeText={(v) => handleChange('descricao', v)}
        multiline={true} // Permite quebra de linha
        numberOfLines={4} // Sugere altura inicial
      />

      <TouchableOpacity // Botão customizado
        style={styles.button} 
        onPress={onSave} // Chama a função handleSave do App.js
        activeOpacity={0.8} // Efeito visual de clique
      >
        <Text style={styles.buttonText}>Salvar Evento</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({ // Estilos do formulário
  container: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#1A1A1A' },
  input: { borderWidth: 1, borderColor: '#DDD', padding: 12, borderRadius: 8, marginBottom: 12, fontSize: 16 },
  textArea: { height: 80, textAlignVertical: 'top' }, // Alinha o texto no topo no Android
  button: { backgroundColor: '#007AFF', padding: 16, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});