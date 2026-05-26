import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaInicial from './componentes/TelaInicial/index';
import Tela1 from './componentes/Tela1/index';
import Tela2 from './componentes/Tela2/index';
import Tela3 from './componentes/Tela3/index';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="TelaInicial" component={TelaInicial}/>

        <Stack.Screen name="Tela1" component={Tela1}/>

        <Stack.Screen name="Tela2" component={Tela2}/>

        <Stack.Screen name="Tela3" component={Tela3}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}