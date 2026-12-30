import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text className="text-red-500 text-4xl bg-purple-500">
        Edit src/app/home.tsx to edit this screen.
      </Text>
      <Link href="/(auth)/sign-up">Back to Sign Up</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});