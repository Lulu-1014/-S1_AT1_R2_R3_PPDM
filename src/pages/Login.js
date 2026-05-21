import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Login() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../assets/images/fundo.png")}
      blurRadius={2}
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Oriana Hoteis</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("Home")}
          style={styles.Button}
        >
          <Text style={styles.text}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate("Cadastro")}
          style={styles.Button}
        >
          <Text style={styles.text}>Cadastro</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },

  title: {
    color: "#42dcffc7",
    fontSize: 50,
    fontWeight: "bold",
    fontStyle: "italic",
    alignItems: "center",
    justifyContent: "center",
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

  text: {
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },
});
