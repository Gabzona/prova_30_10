import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import {Checkbox} from 'react-native-paper';

export default function App() {
  const [task, setTask] = useState("");
  const [check, setCheck] = useState(false);

  return (
    <ScrollView>
      <View style={styles.container}>
        <Text class="titulo" style={styles.title}> To-do List</Text>
        <Checkbox position='leading' label={task} status={check? 'checked' : 'unchecked'}
        onPress={()=> setCheck(!check)}/>
        
        <View>
          <TextInput style={styles.input}>Type your task here...</TextInput>
          <TouchableOpacity style={styles.button} onPress={()=> alert(task)}>Add</TouchableOpacity>
        </View>
      </View>
    <br/>
      <View class="contact" style={styles.contact}>
        <Text>Found a bug?</Text>
        <Text>Contact gabriella_francisco@estudante.sesisenai.org.br</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{},
  input: {},
  button: {},
});

// -----------------------------------

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin:'https://69037bc8d0f10a340b248335.mockapi.io/' //permite apenas requisições desse domínio
}))


app.listen(8000, ()=>{
    console.log("Servidor rodando na porta 8000")
})

