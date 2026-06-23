import React,{useState} from 'react';
import { View, Text, StyleSheet,TextInput, Image,TouchableOpacity} from 'react-native';
import RectangleShape from '../Componets/shapes/Rectangle';
import AppButton from '../Componets/AppButton';

import {validateRegister,validateUsername,validateEmail,validateConfirmPassword,validateLogin,validatePassword} from '../utils/validation';
import { register } from '../services/login/Register';
import { Alert } from 'react-native';

const RegisterScreen = ({ navigation }: any) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [usernameError, setUsernameError] = useState('');
const [emailError, setEmailError] = useState('');
const [passwordError, setPasswordError] = useState('');
const [confirmPasswordError, setConfirmPasswordError] = useState('');
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const handleUsernameChange = (text: string) => {
 
  const filteredText = text.replace(/[^A-Za-z ]/g, '');

  setUsername(filteredText);

  if (filteredText.length === 0) {
    setUsernameError('');
  } else if (filteredText.length < 3) {
    setUsernameError('Username must be at least 3 characters');
  } else {
    setUsernameError('');
  }
};
const handleEmailChange = (text: string) => {
  setEmail(text);
  setEmailError(validateEmail(text));
};
const handlePasswordChange = (text: string) => {
  setPassword(text);

  setPasswordError(validatePassword(text));

  if (confirmPassword) {
    setConfirmPasswordError(
      validateConfirmPassword(text, confirmPassword),
    );
  }
};
const handleConfirmPasswordChange = (text: string) => {
  setConfirmPassword(text);

  setConfirmPasswordError(
    validateConfirmPassword(password, text),
  );
};

    const handleRegister = async () => {
  const errors = validateRegister(
    username,
    email,
    password,
    confirmPassword
  );

  setUsernameError(errors.username || "");
  setEmailError(errors.email || "");
  setPasswordError(errors.password || "");
  setConfirmPasswordError(errors.confirmPassword || "");

  // stop if validation fails
  if (Object.keys(errors).length > 0) return;

  try {
    const response = await register({
      username,
      email,
      password,
    });

    console.log("REGISTER SUCCESS:", response);

    // go to success screen or login
    navigation.navigate("Login");

  } catch (error) {
    console.log("REGISTER ERROR:",error);
    

    Alert.alert("Error", "Registration failed");
  }
};

      const styles = StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: '#fff', // white background
          
        },
      });
    
  return (
    <View style={styles.container}>
      <Image
              source={require('../Assets/images/corner.png')}
              style={{ width: 150, height: 150, position: 'absolute', top: 0, left: 0 }}
              />
      <View
       
  style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 140,
  }}
>
  <View>
    <Text
      style={{
        color: '#000',
        fontSize: 40,
        fontWeight: 'bold',
        marginLeft: 10,
      }}
    >
      Register
    </Text>

    <Text
      style={{
        marginTop: 5,
        color: '#000',
        fontSize: 20,
        marginLeft: 10,
      }}
    >
      please register to login
    </Text>
  </View>

  <Image
    source={require('../Assets/images/user.png')}
    style={{
      width: 200,
      height: 150,
      marginRight: 50,
      
    }}
  />
</View>
      
        
        
       <RectangleShape height={50}>
  <TextInput
    placeholder="Username"
    value={username}
    onChangeText={handleUsernameChange}
    style={{
      flex: 1,
      paddingLeft: 40,
      fontSize: 20,
      fontWeight: 'bold',
    }}
  />
</RectangleShape>


            <Text style={{ color: 'red',alignSelf:'center',marginTop:5}}>{usernameError}</Text>
            
            <RectangleShape height={50}>
              
           
        
         <TextInput 
          placeholder="Email"
          value={email}
          onChangeText={handleEmailChange}
            style={{ 
              flex:1,
              paddingLeft:40,
              fontSize:20 ,
              fontWeight: 'bold',
            }}
            />
            </RectangleShape>
            
<Text style={{ color: 'red',alignSelf:'center',marginTop:5 }}>{emailError}</Text>
            <RectangleShape height={50}>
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
        paddingLeft: 40,
        fontSize: 20,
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
            
<Text style={{ color: 'red',alignSelf:'center' ,marginTop:5}}>{passwordError}</Text>
           <RectangleShape height={50}>
  <View
    style={{
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    }}
  >
    <TextInput
      placeholder="Confirm Password"
      value={confirmPassword}
      onChangeText={handleConfirmPasswordChange}
      secureTextEntry={!showConfirmPassword}
      style={{
        flex: 1,
        paddingLeft: 40,
        fontSize: 20,
        fontWeight: 'bold',
      }}
    />

    <TouchableOpacity
      onPress={() =>
        setShowConfirmPassword(!showConfirmPassword)
      }
      style={{
        paddingRight: 15,
      }}
    >
      <Image
        source={
          showConfirmPassword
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
            
<Text style={{ color: 'red' ,alignSelf:'center',marginTop:5}}>{confirmPasswordError}</Text>

    
            <AppButton title="Register"
            onPress={handleRegister}
            style={{ marginTop: 30, justifyContent: 'center',}} 
            
            />
           <TouchableOpacity
                   onPress={() => navigation.navigate('Login')}>
                   <Text
                     style={{
                       textAlign: 'center',
                       marginTop: 20,
                       color: '#000000',
                       fontSize: 20,
                     }}>
                     Already registerd? login here
                   </Text>
                 </TouchableOpacity>
    </View>
  );
};

export default RegisterScreen;