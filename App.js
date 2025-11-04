import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import {Checkbox} from 'react-native-paper';
import square from './assets/componentes/square';
import xsquare from './assets/componentes/xsquare';
import edit from './assets/componentes/edit';
import trash from './assets/componentes/trash';

export default function App() {
  const [task, setTask] = useState([]);
  const [loading, setLoading] = useState(true);
  const [check, setCheck] = useState(false);

  const api_url = "https://69037bc8d0f10a340b248335.mockapi.io/";

  useEffect(() => {
    fetch(api_url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then(res => res.json())
      .then(data => {
        setTask(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        alert("Erro ao conectar à API");
        setLoading(false);
      });
  }, []);

  let toDoList = [];
  let index = 0

  function newTask (){
    let entry = document.getElementById(entrada); //pegando os dados que estão no input
    let entryObj = { //fazendo o json pra mandar pra api dps
      id: index,
      task: entry,
    };
    index++
    toDoList.push(entryObj); //e empurrando pro array do toDoList
    showTask() //chamamos a função que vai mostrar a tarefa
  };

  function showTask(){
    let div = document.getElementById("tasks"); //vai ser na view que tem id tasks
    let html = 
    toDoList.forEach(elemento => { //para cada elemento do array toDoList
      let html = <Checkbox onPress={updateTask(elemento.id)} label={elemento.task}/> //fazemos uma checkbox com o seu texto
    });
    
    div.innerHTML = html //botamos essa checkbox dentro do view
  };

  function updateTask(){
    toDoList = "";
  };

  function deleteTask(){}

  return (
    <ScrollView style={styles.background}>
      <View style={styles.container}>
        <Text class="titulo" style={styles.title}> To-do List</Text>
      </View>

      <View id="tasks">
        {task.map((t) => {
          <Image source={square}/>;
          <Text style={styles.text}>{t.task}</Text>
        })}
      </View>

      <View>
        <TextInput id="entrada" value ="task"style={styles.input}>Type your task here...</TextInput>
      <TouchableOpacity style={styles.button} onPress={()=> newTask()}>Add</TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: "FFB4B4",
    flex: "items-center",
    display: "grid",
    padding: "16px",
    height: "100vh",
  },
  container: {
    backgroundColor: 'white',
    display: "flex",
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: "column",
    width: "91.6%",
    maxWidth: "448px",
    padding: "28px",
    minHeight: "550px",
    borderCurve: "12px"
  },
  title:{},
  input: {},
  button: {},
});

// -----------------------------------

