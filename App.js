import { StyleSheet, Text, View , Image, TextInput, Pressable} from 'react-native'
import React, { useState } from 'react'

const App = () => {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [imc, setImc] = useState(null)

  const handleSubmit = () => {
  if(!weight || !height){
    setImc(null)
    return alert('Please fill the fields')
  }
  const h = height / 100
  const result = (weight / (h*h)).toFixed(1)
  setImc(result)
}

const getImage = () => {
  if(!imc) return null
  if(imc < 18.5) return require('./assets/maigre.png')
  if(imc >= 18.5 && imc < 25) return require('./assets/normal.png')
  if(imc >= 25 && imc < 30) return require('./assets/surpoids.png')
  if(imc >= 30 && imc < 40) return require('./assets/obese.png')
  if(imc >= 40) return require('./assets/t_obese.png')
}
   
  return (
    <View style={styles.container}>
      <Text style={styles.title}>IMC For II-Master BDCC 1</Text>
      <Image source={require('./assets/imc.png')} style={{width:140, height:140, resizeMode:'contain'}}  />
      <View style={{height:20}} ></View>
      <View style={styles.columnBlock}>
          <View style={styles.rowBlock}>
            <Text>Poids:</Text>
            <TextInput placeholder='ex: 70' keyboardType='numeric' value={weight} onChangeText={setWeight} style={styles.input}  />
            <Text>Kg</Text>
          </View>
          <View style={styles.rowBlock}>
            <Text>Taille:</Text>
            <TextInput placeholder='ex: 180' keyboardType='numeric' value={height} onChangeText={setHeight} style={styles.input} />
            <Text>Cm</Text>
          </View>
      </View>
      <Pressable onPress={handleSubmit} style={styles.btn}>
        <Text style={{color:'#fff'}}>Calculer imc</Text>
      </Pressable>
      {imc && (
        <>
          <Text style={styles.result}>IMC: {imc}</Text>
          <Image style={styles.resultImage} source={getImage()} />
        </>
      )}
    </View>
    
  )
}

export default App

const styles = StyleSheet.create({
  container : {
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  title : {
    fontSize:30,
    fontWeight:'bold'
  },
  rowBlock : {
    flexDirection:'row',
    alignItems:'center',
    marginBottom:30
  },
  columnBlock : {
    flexDirection:'column'
  },
  input : {
    width:'80%',
    borderWidth:1,
    borderColor:"#333",
    borderRadius:6,
    marginHorizontal:5
  },
  btn : {
    padding:16,
    borderRadius:6,
    backgroundColor:'#2a28d8ff'
  },
  result : {
    fontSize:22,
    fontWeight:'bold',
    marginTop:20

  },
  resultImage : {
    width:180,
    height:180,
    resizeMode:'contain'
  }
})