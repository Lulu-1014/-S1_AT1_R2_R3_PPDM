import {
  StyleSheet,
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";

export default function Home() {
  const navigation = useNavigation();

  const route = useRoute()
  const { name } = route.params || ""

  return (
    <ImageBackground
      source={require("../assets/images/fundo.png")}
      blurRadius={2}
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      <Text style={styles.Text}>Seja bem-vindo</Text>
      <Text style={styles.textName}> {name}</Text>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
          style={styles.Button}
        >
          <Text>Início</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  Text: {
    fontSize: 50,
    fontWeight: "bold",
    fontStyle: "italic",
    alignContent: "center",
    justifyContent: "center",
    color: "#42dcffc7",
  },

  textName: {
    fontSize: 30,
    fontStyle: "italic",
    color: "#fff"
  },

  Button: {
    justifyContent: "center",
    alignItems: "center",
    width: 200,
    height: 50,
    borderRadius: 30,
    borderWidth: 0.2,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 10,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 5,
    backgroundColor: "#e97b36c7",
    borderColor: "#ffa742c7",
    shadowColor: "#ffa742c7",
    position: "relative",
    padding: 20,
  },
});
