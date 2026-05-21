import { NavigationContainer } from "@react-navigation/native"; // componente que vai envolver a navegação do aplicativo
import { createNativeStackNavigator } from "@react-navigation/native-stack"; // importa função para criar um navegador de pilha

import Home from "./src/pages/Home"
import Login from "./src/pages/Login";
import Cadastro from "./src/pages/Cadastro";

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
