import React, { useState } from 'react';

import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setIMC] = useState('');
  const [erro, setErro] = useState('');

  const calcularIMC = () => {
    const p = parseFloat(peso);
    const h = parseFloat(String(altura).replace(',', '.'));

    if (isNaN(p) || isNaN(h)) {
      setErro('Por gentileza, insira valores válidos!');
      setIMC(null);
      setTimeout(()=>{
        setErro('');
      }, 2000)
      return;
    }

    setErro(''); 


    const resultado = (p/Math.pow(h,2)).toFixed(2);

    console.log(resultado);

    setIMC(resultado); 
  };

  const classificacaoIMC = (imc) => {
    let descricaoIMC = '';
    if (imc <= 18.5){
      descricaoIMC = 'Abaixo do peso'
      cor = '#b8b814';
    }else if (imc > 18.5 &&  imc <= 24.9){
      descricaoIMC = 'Peso normal'
      cor = '#2ecc71';
    }else if (imc >= 25 && imc<= 29.9){
      descricaoIMC = 'Sobrepeso';
      cor = '#eead2d';
    }else if (imc >= 30 && imc <= 34.9){
      descricaoIMC = 'Obesidade grau I';
      cor = '#ff746c';
    }else if (imc >= 35 && imc <= 39.9){
      descricaoIMC = 'Obesidade grau II';
      cor = '#ff2c2c';
    }else{
      descricaoIMC = 'Obesidade grau II';
      cor = '#950606';
    }

    return {'descricao': descricaoIMC, 'cor': cor};
  };

  const limpar = () => {
    setPeso('');
    setAltura('');
    setIMC('');
    setErro(''); 
  }

  const definicoesIMC = imc ? classificacaoIMC(imc) : null;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de IMC</Text>

      <TextInput
        style={styles.input}
        placeholder="Peso (kg)"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />

      <TextInput
        style={styles.input}
        placeholder="Altura (m)"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <Button title="Calcular IMC" onPress={calcularIMC} />
      <View style={{ marginTop: 2 }}>
        <Button title="Limpar" color="#3c3c3c" onPress={limpar} />
      </View>

      {imc && definicoesIMC && <Text style={[styles.result, {color:definicoesIMC.cor }]}>IMC: {imc} ⭢ {definicoesIMC.descricao}</Text>}

      {erro ? <Text style={styles.error}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ecf0f1',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    width: '50%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: '#fff',
  },

  result: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: 'green',
  },

  error: {
    fontSize: 16,
    color: 'red',
    marginTop: 10
  },
})
