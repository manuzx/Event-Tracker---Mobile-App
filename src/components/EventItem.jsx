import React from 'react'; // Importa o React
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native'; // Importa componentes de toque e texto

// Componente funcional que recebe o item da lista e a função de clique
export const EventItem = ({ item, onPress }) => (
  // TouchableOpacity torna o card inteiro clicável
  <TouchableOpacity style={styles.card} onPress={() => onPress(item)}>
    <View>
      <Text style={styles.cardTitle}>{item.nome}</Text> 
      <Text style={styles.cardData}>{item.data}</Text> 
    </View>
    <Text style={styles.arrow}>›</Text> {/* Ícone decorativo para indicar clique */}
  </TouchableOpacity>
);

const styles = StyleSheet.create({ // Estilos do Card
  card: {
    backgroundColor: '#fff', // Fundo branco
    marginHorizontal: 20, // Espaçamento lateral
    marginTop: 12, // Espaçamento superior entre cards
    padding: 18, // Espaçamento interno
    borderRadius: 12, // Bordas arredondadas
    flexDirection: 'row', // Alinha conteúdo e seta em linha
    justifyContent: 'space-between', // Joga a seta para o canto oposto
    alignItems: 'center', // Centraliza verticalmente
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS (cor)
    shadowOffset: { width: 0, height: 2 }, // Direção da sombra
    shadowOpacity: 0.1, // Transparência da sombra
    shadowRadius: 4, // Desfoque da sombra
  },
  cardTitle: { fontSize: 17, fontWeight: '600', color: '#333' },
  cardData: { color: '#666', marginTop: 4 },
  arrow: { fontSize: 24, color: '#CCC' }
});