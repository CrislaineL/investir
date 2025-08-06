import { useState } from "react";
import { View, Text,  Button, StyleSheet, ScrollView } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent: "center",
    color: "#ffffffff",
   
  },
  title:{
    fontSize: 24,
    fontWeight: "bold",
    margin:20,
    color: "#398fffff"
  },
  text:{
    fontSize:16,
    color:"#ff0000ff"
  },
   input:{
    borderColor:"#2693dbff",
    borderWidth:1,
    padding:10,
    margin:10,
    borderRadius:5,
    fontSize: 16
   }
});

export default function App() {
  
  const [mensal, setMensal] = useState(""); 
  const [meses, setMeses] = useState("");   
  const [juros, setJuros] = useState("");   
  const [resultado, setResultado] = useState(""); 
  const calcularInvestimento = () => {

    const vMensal = parseFloat(mensal);
    const t = parseInt(meses);
    const i = parseFloat(juros)

    if (isNaN(vMensal) || isNaN(t) || isNaN(i)) {
      setResultado("Preencha todos os campos corretamente.");
      return;
    }

    const montanteSemJuros = vMensal * t;
    let montanteComJuros = 0;
    for (let j = 1; j <= t; j++) {
      montanteComJuros = montanteComJuros + montanteComJuros * i + vMensal;
    }

    setResultado(
      ` Montante sem juros: R$ ${montanteSemJuros.toFixed(2)}\n` +
      ` Montante com juros compostos: R$ ${montanteComJuros.toFixed(2)}`
    );
  };

  return (
    <View 
    style={styles.container}
    >
      <Text style={styles.title}>Simulador de Investimento</Text>

      <TextInput
        placeholder="Valor mensal investido (R$)"
        keyboardType="numeric"
        style={styles.input}
        value={mensal}
        onChangeText={setMensal}
      />

      <TextInput
        placeholder="Número de meses"
        keyboardType="numeric"
        style={styles.input}
        value={meses}
        onChangeText={setMeses}
      />

      <TextInput
        placeholder="Taxa de juros mensal (%)"
        keyboardType="numeric"
        style={styles.input}
        value={juros}
        onChangeText={setJuros}
      />
      <Button title="Calcular" 
      onPress={calcularInvestimento} 
      />
      <Text style={styles.text}>{resultado}</Text>
    </View>
  );
}
