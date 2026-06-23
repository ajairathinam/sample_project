import React from 'react';
import { View } from 'react-native';

type Props = {
  children?: React.ReactNode;
  height?: number;
  backgroundColor?: string;
};

const RectangleShape = ({
  children,
  height = 60,
  backgroundColor = '#FFFFFF',
}: Props) => {
  return (
    <View
      style={{
        width: 350,
        height: height,
        backgroundColor: backgroundColor,
        marginTop: 20,
        alignSelf: 'center',
        justifyContent: 'center',
        borderRadius: 35,
        borderWidth: 1,
        borderColor: '#D3D3D3',

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,

        elevation: 5,
      }}
    >
      {children}
    </View>
  );
};

export default RectangleShape;