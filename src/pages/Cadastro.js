import {
  StyleSheet,
  View,
  ImageBackground,
  TextInput,
  Text,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

export default function Cadastro() {
  const navigation = useNavigation();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <ImageBackground
      source={require("../assets/images/fundo.png")}
      blurRadius={2}
      style={styles.imagem}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Oriana Hoteis</Text>
        <TextInput
          placeholder="Digite seu nome"
          onChangeText={(value) => setNome(value)}
          value={nome}
          style={styles.TextInput}
        />
        <TextInput
          placeholder="Digite seu email"
          keyboardType="email-adress"
          onChangeText={(value) => setEmail(value)}
          value={email}
          style={styles.TextInput}
        />
        <TextInput
          placeholder="Crie sua senha"
          secureTextEntry="true"
          onChangeText={(value) => setSenha(value)}
          value={senha}
          style={styles.TextInput}
        />
        <TouchableOpacity
          onPress={() => navigation.navigate("Home", {name: nome})}
          style={styles.button}
        >
          <Text>Cadastrar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
          style={styles.button}
        >
          <Text>Início</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#03b4dcff"
  },

  card: {
    width: "50%",
    height: "60%",
    gap: 5,
  },

  TextInput: {
    width: "100%",
    height: "8%",
    backgroundColor: "#f08929a1",
    color: "#fff",
    borderRadius: 20,
  },

  button: {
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
    backgroundColor: "#85dbeec7",
    borderColor: "#42dcffc7",
    shadowColor: "#42dcffc7",
    position: "relative",
    padding: 20,
  },

  imagem: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});
