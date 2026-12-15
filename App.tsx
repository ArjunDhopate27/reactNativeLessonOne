import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  View,
  Text,
  StyleSheet,
  } from 'react-native';
import FlatCards from './componants/FlatCards';
import ActionCards from './componants/ActionCards';


const App = () => {
  return (
    
    <SafeAreaView style={styles.container}>
      <View >
      <FlatCards/>
      <Text style={styles.text}>Hello World!</Text>
      <Text>hello doston </Text>
      <Text>hello doston </Text>
      <Text>hello doston </Text>

      <ActionCards></ActionCards>

    </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems:'center',
    justifyContent:'center',
    flex: 1,
    backgroundColor: '#8dc7ce',
    paddingBottom:150,
    
  },
  text: {
    alignItems:'center',
    fontSize: 24,
    color: 'black',
  },
});


export default App