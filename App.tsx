import { StatusBar } from 'expo-status-bar';
import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function App() {
  const [age, setAge] = useState<string>("")
  const trimmed = age.trim()
  const isValidAge = /^\d+$/.test(trimmed) && parseInt(trimmed, 10) > 0;
  const ageAsNumber = isValidAge ? parseInt(trimmed,10) : NaN;
  const lowerRate = isValidAge ? (220-ageAsNumber) * 0.65 : 0
  const upperRate = isValidAge ? (220-ageAsNumber) * 0.85 : 0

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text>Enter your age:</Text>
      <TextInput style={styles.input}
        placeholder="Age"
        keyboardType='number-pad'
        value={age}
        onChangeText={ setAge }
        />
        <Text style={styles.text}>Lower limit: {lowerRate.toFixed(2)} bpm</Text>
        <Text style={styles.text}>Upper limit: {upperRate.toFixed(2)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontWeight: 600,
    fontSize: 22,
    marginTop: 50,
    marginBottom: 20,
  },
  text: {
    marginVertical: 0,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    marginVertical: 15,
    width: '25%',
  },
});
