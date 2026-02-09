import React from 'react'; // Importa o React
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'; // Componentes de tela cheia

export const EventModal = ({ item, onClose }) => {
  // Cláusula de guarda: se o item for nulo, o componente não renderiza nada
  if (!item) return null;

  return (
    <Modal 
      animationType="fade" // Transição suave de opacidade
      transparent={true} // Permite ver o fundo por trás do modal
      visible={!!item} // Converte o objeto em booleano (true se existir item)
      onRequestClose={onClose} // Fecha ao apertar botão "voltar" no Android
    >
      <View style={styles.overlay}> {/* Camada escura que cobre o app */}
        <View style={styles.container}> {/* Caixa branca do modal */}
          <Text style={styles.header}>Detalhes</Text>
          
          <ScrollView> {/* Permite rolar se o texto da descrição for muito longo */}
            <Text style={styles.label}>Evento</Text>
            <Text style={styles.value}>{item.nome}</Text>

            <Text style={styles.label}>Data</Text>
            <Text style={styles.value}>{item.data}</Text>

            <Text style={styles.label}>Responsável</Text>
            <Text style={styles.value}>{item.responsavel}</Text>

            <Text style={styles.label}>Descrição</Text>
            <Text style={styles.description}>{item.descricao}</Text>
          </ScrollView>

          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({ // Estilos do Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' }, // Fundo semi-transparente
  container: { width: '85%', backgroundColor: '#fff', borderRadius: 16, padding: 20, maxHeight: '80%' }, // Janela centralizada
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  label: { fontSize: 12, color: '#007AFF', fontWeight: 'bold', marginTop: 10 }, // Labels em destaque azul
  value: { fontSize: 16, marginBottom: 5, color: '#333' },
  description: { fontSize: 15, color: '#555', lineHeight: 22 }, // Texto com espaçamento entre linhas
  closeBtn: { marginTop: 20, padding: 12, backgroundColor: '#F0F0F0', borderRadius: 8, alignItems: 'center' },
  closeBtnText: { fontWeight: 'bold', color: '#333' }
});