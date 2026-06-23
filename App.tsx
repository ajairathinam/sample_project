import React from "react";
import { View, Text, StyleSheet } from "react-native";
import LoginScreen from './src/Screens/LoginScreen';
import SuccessScreen from "./src/Screens/SuccessScreen";
import AppNavigation from "./src/Componets/navigation/AppNavigation";
import RegisterScreen from "./src/Screens/RegisterScreen";
/*const App = () => {
  return <LoginScreen/>;
};*/
const App = () => {
  return <AppNavigation />;
};
/*const App = () => {
  return <RegisterScreen/>;
};*/

export default App;