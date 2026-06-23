import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';

interface AppButtonProps {
  title: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  width?: number;
  height?: number;
}

const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  style,
  width = 220,
  height = 50,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { width, height },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4FB4B3',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center', // 🔥 ensures center if parent not centered
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
});

export default AppButton;