import { Text, View, StyleSheet, TextInput, Pressable, Alert } from "react-native";
import {useState} from 'react';
import { Link } from "expo-router";

export default function Auth() {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("")
  const [display, setDisplay] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const handlePress = () => {
    Alert.alert("Success", "Sign Up button pressed!");
  };
  return (
    <View style={styles.container}>
      <Text style={{ fontWeight: "bold", fontSize: 40, marginBottom: 25 }}>
        Roomie
      </Text>
      <Text style={{ fontWeight: "bold", fontSize: 20 }}>
        Create Your Account
      </Text>
      <Text style={{ fontSize: 15, color: "#444547" }}>
        Join Roomie and make shared living easier
      </Text>
      <TextInput
        style ={[styles.input]}
        placeholder="First Name"
        value={fname}
        onChangeText={setFname}
        autoCapitalize="words"
        textContentType="givenName"
      />
      <TextInput
        style={[styles.input]}
        placeholder="Last Name"
        value={lname}
        onChangeText={setLname}
        autoCapitalize="words"
        textContentType="familyName"
      />
      <TextInput
        style={[styles.input]}
        placeholder="Display Name"
        value={display}
        onChangeText={setDisplay}
      />
      <TextInput
        style={[styles.input]}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        textContentType="emailAddress"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        textContentType="newPassword"
      />
      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={{ color: "#f7f8fa" }}>Sign Up</Text>
      </Pressable>
      <Text style={{ marginTop: 20, color: "#444547" }}>
        Already have an account? <Link style={{ color: "blue" }} href="/(auth)/sign-in">Sign In</Link>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 50,
  },
  input: {
    width: "80%",
    height: 48,
    borderWidth: 1,
    borderColor: "#DCE3EA",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginTop: 20,
    backgroundColor: "#FFFFFF",
  },
  button: {
    width: "80%",
    height: 40,
    backgroundColor: "#2563EB",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },
});