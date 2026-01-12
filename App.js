import react,{useState} from 'react';
import { Image,View, Text, Button, TextInput, StyleSheet,ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'; 
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function HomeScreen({ navigation }) {
  const [name, setName] = useState('');

  return (
    <View style={styles.container}>
      <Image source={require('./assets/download.jpg')} style={{width:100,height:100,alignSelf:'center',marginBottom:50}} />
      <Text style={styles.title}>Enter Your Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('Details', { userName: name })}
      />
    </View>
  );
}

function DetailsScreen({ route }) {
  const { userName } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Hello, {userName}!</Text>
      <Text style={styles.content}>
        <ScrollView>
          <Image source={require('./assets/download.jpg')} style={{width:500,height:100,alignSelf:'left',marginBottom:20}} />
          <Image source={require('./assets/download.jpg')} style={{width:500,height:100,alignSelf:'left',marginBottom:20}} />  
          <Image source={require('./assets/download.jpg')} style={{width:500,height:100,alignSelf:'left',marginBottom:20}} /> 
          <Image source={require('./assets/download.jpg')} style={{width:500,height:100,alignSelf:'left',marginBottom:20}} />     
          <Image source={require('./assets/download.jpg')} style={{width:500,height:100,alignSelf:'left',marginBottom:20}} /> 
          <Image source={require('./assets/download.jpg')} style={{width:500,height:100,alignSelf:'left',marginBottom:20}} /> 
          <Image source={require('./assets/download.jpg')} style={{width:500,height:100,alignSelf:'left',marginBottom:20}} />
        </ScrollView>
      </Text>
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    paddingTop:40,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  content: {
    fontSize: 18,
    textAlign: 'center',
  },
});       