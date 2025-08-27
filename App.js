import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0)

  const handleIncrement = () => {
    setContador(contador + 1)
  }
  
  const handleDecrement = () => {
    contador > 0 && setContador(contador - 1)
  }

  const HandleReset = () => {
    setContador(0)
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contador</Text>
      <Text style={styles.counterText}>{contador}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleIncrement}>
         <Text style={styles.buttonText}>Aumentar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleDecrement}>
         <Text style={styles.buttonText}>Diminuir</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
      style={[styles.button, styles.reset]}
      onPress={HandleReset}>
        <Text style={styles.buttonText}>Zerar</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#0F0F0F', // fundo quase preto
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#00FFFF', // ciano neon
    textShadowColor: '#00FFFF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10, // efeito glow
  },
  counterText: {
    fontSize: 68,
    fontWeight: 'bold',
    color: '#FF6F00', // rosa neon
    marginBottom: 30,
    textShadowColor: '#FF00FF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 44,
    borderRadius: 30,
    backgroundColor: '#00FFFF', // botão ciano neon
    shadowColor: '#00FFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 8,
    marginHorizontal: 6,
  },
  buttonText: {
    color: '#0F0F0F', // texto escuro pra contraste
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row-reverse',
    marginBottom: 20,
    gap: 12,
  },
  reset: {
    backgroundColor: '#FF6F00', // botão rosa neon
    shadowColor: '#FF00FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 8,
  },
});
