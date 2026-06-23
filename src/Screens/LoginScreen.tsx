import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
} from 'react-native';

import RectangleShape from '../Componets/shapes/Rectangle';
import AppButton from '../Componets/AppButton';
import { validateUsername,validatePassword } from '../utils/validation';
import { login } from '../services/login/Auth';
import { Alert } from 'react-native';


const LoginScreen = ({ navigation }: any) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
   const [usernameError, setUsernameError] = useState('');
   const [passwordError, setPasswordError] = useState('');
   const [showPassword, setShowPassword] = useState(false);

  const handleUsernameChange = (text: string) => {
  const filteredText = text.replace(/[^A-Za-z ]/g, '');

  setUsername(filteredText);
  setUsernameError(validateUsername(filteredText));
};
  
  const handlePasswordChange = (text: string) => {
    setPassword(text);
  
    setPasswordError(validatePassword(text));
  
  };
  
 

  
  

const handleLogin = async () => {
    try {
      const response = await login({
        username: username,
        password: password,
      });

      console.log("LOGIN SUCCESS:", response);

      
      navigation.replace("Success");

    } catch (error) {
      console.log("LOGIN ERROR:",error);
      

      Alert.alert("Login Failed", "Invalid username or password");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../Assets/images/corner.png')}
        style={{
          width: 150,
          height: 150,
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      />

      <Image
        source={require('../Assets/images/log.png')}
        style={{
          width: 250,
          height: 250,
          resizeMode: 'contain',
          alignSelf: 'center',
          marginVertical: 20,
          marginTop: 150,
        }}
      />

      <RectangleShape>
        <TextInput
          placeholder="Username"
          value={username}
          onChangeText={handleUsernameChange}
          style={{
            flex: 1,
            paddingLeft: 25,
            fontSize: 25,
            fontWeight: 'bold',
          }}
        />
      </RectangleShape>
<Text
  style={{
    color: 'red',
    textAlign: 'center',
    marginTop: 5,
  }}>
  {usernameError}
</Text>
      <RectangleShape>
  <View
    style={{
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    }}
  >
    <TextInput
      placeholder="Password"
      value={password}
      onChangeText={handlePasswordChange}
      secureTextEntry={!showPassword}
      style={{
        flex: 1,
        paddingLeft: 25,
        fontSize: 25,
        fontWeight: 'bold',
      }}
    />

    <TouchableOpacity
      onPress={() => setShowPassword(!showPassword)}
      style={{
        paddingRight: 15,
      }}
    >
      <Image
        source={
          showPassword
            ? require('../Assets/images/eye.png')
            : require('../Assets/images/eye-off.png')
        }
        style={{
          width: 24,
          height: 24,
          resizeMode: 'contain',
        }}
      />
    </TouchableOpacity>
  </View>
</RectangleShape>
<Text
  style={{
    color: 'red',
    textAlign: 'center',
    marginTop: 5,
  }}>
  {passwordError}
</Text>
      <Text
        style={{
          color: 'red',
          marginTop: 10,
          textAlign: 'center',
        }}>
        
      </Text>

      <AppButton
        title="Login"
        onPress={handleLogin}
        style={{
          
        }}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('Register')}>
        <Text
          style={{
            textAlign: 'center',
            marginTop: 20,
            color: '#000000',
            fontSize: 20,
          }}>
          Don't have an account? Sign up
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default LoginScreen;