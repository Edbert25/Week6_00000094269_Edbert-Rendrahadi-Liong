import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import { CustomTextInput, NIMInput } from "../../components/input";

export default function HomeScreen() {
  const [nameInput, setNameInput] = useState("");
  const [nimInput, setNimInput] = useState("");

  const [name, setName] = useState("");
  const [nim, setNim] = useState("");

  const handleSubmit = () => {
    setName(nameInput);
    setNim(nimInput);
  };

  return (
    <View style={styles.container}>
      <CustomTextInput
        value={nameInput}
        onChangeText={setNameInput}
        returnKeyType="next"
      />

      <NIMInput
        value={nimInput}
        onChangeText={setNimInput}
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
      />

      <Text style={styles.text}>
        {name !== "" && `${name} - ${nim}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
  },
});