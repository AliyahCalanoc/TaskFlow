import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TaskFlow</Text>
      </View>

      {/* Input Action Row */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.inputField}
          placeholder="Enter task description..."
          placeholderTextColor="#A0AABF"
        />
        <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
          <MaterialIcons name="add" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Task List Items */}
      <View style={styles.taskItem}>
        <MaterialIcons
          name="check-box-outline-blank"
          size={20}
          color="#5A6472"
          style={styles.taskIcon}
        />
        <Text style={styles.taskText}>Review project documentation</Text>
      </View>

      <View style={styles.taskItem}>
        <MaterialIcons
          name="check-box-outline-blank"
          size={20}
          color="#5A6472"
          style={styles.taskIcon}
        />
        <Text style={styles.taskText}>Complete quarterly assignment</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
  },
  header: {
    paddingTop: 50,
    paddingBottom: 16,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2A44",
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  inputField: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
    color: "#1F2A44",
    fontSize: 15,
  },
  actionButton: {
    backgroundColor: "#2E5BBA",
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
  },
  taskIcon: {
    marginRight: 12,
  },
  taskText: {
    fontSize: 15,
    color: "#333333",
  },
});
