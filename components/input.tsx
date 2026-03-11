import React from "react";
import { TextInput, StyleSheet, View, Text } from "react-native";

type InputProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  returnKeyType?: "next" | "done";
};

export function CustomTextInput({
  value,
  onChangeText,
  onSubmitEditing,
  returnKeyType = "next",
}: InputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={value}
        onChangeText={onChangeText}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
      />
    </View>
  );
}

export function NIMInput({
  value,
  onChangeText,
  onSubmitEditing,
  returnKeyType = "done",
}: InputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>NIM</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your NIM"
        keyboardType="numeric"
        value={value}
        onChangeText={onChangeText}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "80%",
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
});