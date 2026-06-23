import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

const SuccessScreen = () => {
  const styles = StyleSheet.create({
      container: {
        flex: 1,
  
        backgroundColor: '#fff', // white background
       
      },
    });
  return (
    <View style={styles.container}>
      <Image
        source={require('../Assets/images/successlogin.png')}
        style={{
          width: 250,
          height: 250,
          marginTop: 200,
          resizeMode: 'contain',
          alignSelf: 'center',
          marginVertical: 20,
        }}
      />

      <Text
        style={{
          textAlign: 'center',
          marginTop: 20,
          color: '#000000',
          fontSize: 18,
          fontWeight: 'bold',
        }}
      >
        LOGIN SUCCESSFUL
      </Text>
    </View>
  );
};

export default SuccessScreen;