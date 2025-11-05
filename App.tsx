import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function App() {
  const [age, setAge] = useState<string>("");

  
  const ageAsNumber: number = !isNaN(Number(age)) ? Number(age) : 0;

  
  const lowerLimit: number = (220 - ageAsNumber) * 0.65;
  const upperLimit: number = (220 - ageAsNumber) * 0.85;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Sykkeen rajat</Text>
      <TextInput
        placeholder="Syötä ikä"
        keyboardType="number-pad"
        style={styles.field}
        value={age}
        onChangeText={setAge}
      />
      <Text style={styles.field}>Alaraja: {lowerLimit.toFixed(0)} bpm</Text>
      <Text style={styles.field}>Yläraja: {upperLimit.toFixed(0)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  field: {
    marginVertical: 8,
    fontSize: 18,
  },
});