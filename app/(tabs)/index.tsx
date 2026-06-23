import { supabase } from "@/lib/supabase";
import { MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  // ✅ EDIT MODAL STATE
  const [editVisible, setEditVisible] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");

  // ✅ CUSTOM POP-UP STATE
  const [popup, setPopup] = useState<{
    visible: boolean;
    message: string;
    type: "success" | "danger";
  }>({
    visible: false,
    message: "",
    type: "success",
  });

  // ✅ DELETE CONFIRMATION MODAL STATE
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  // ✅ TRIGGER POP-UP MESSAGE FUNCTION
  function showPopup(message: string, type: "success" | "danger" = "success") {
    setPopup({ visible: true, message, type });
    setTimeout(() => {
      setPopup((prev) => ({ ...prev, visible: false }));
    }, 2500);
  }

  // ✅ READ
  async function loadTasks() {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return console.log(error.message);
    setTasks(data || []);
  }

  // ✅ CREATE
  async function addTask() {
    if (!task.trim()) return;
    const { error } = await supabase
      .from("tasks")
      .insert([{ title: task, completed: false }]);
    if (error) {
      alert(error.message);
      return;
    }

    showPopup("Created successfully!", "success");
    setTask("");
    loadTasks();
  }

  // ✅ TOGGLE COMPLETE
  async function toggleTask(item: Task) {
    const { error } = await supabase
      .from("tasks")
      .update({ completed: !item.completed })
      .eq("id", item.id);
    if (error) return console.log(error.message);
    loadTasks();
  }

  // ✅ OPEN DELETE CONFIRMATION POP-UP
  function confirmDelete(id: string) {
    setTaskToDelete(id);
    setDeleteModalVisible(true);
  }

  // ✅ DELETE
  async function deleteTask() {
    if (!taskToDelete) return;
    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", taskToDelete);

    setDeleteModalVisible(false);
    setTaskToDelete(null);

    if (error) {
      alert(error.message);
      return;
    }

    showPopup("Deleted successfully!", "danger");
    loadTasks();
  }

  // ✅ OPEN EDIT MODAL
  function handleEdit(item: Task) {
    setEditTask(item);
    setEditTitle(item.title);
    setEditVisible(true);
  }

  // ✅ UPDATE
  async function updateTask() {
    if (!editTitle.trim() || !editTask) return;
    const { error } = await supabase
      .from("tasks")
      .update({ title: editTitle })
      .eq("id", editTask.id);
    if (error) {
      alert(error.message);
      return;
    }

    showPopup("Updated successfully!", "success");
    setEditVisible(false);
    setEditTask(null);
    setEditTitle("");
    loadTasks();
  }

  return (
    <View style={styles.container}>
      {/* ✅ NOTIFICATION TOAST POP-UP */}
      {popup.visible && (
        <View
          style={[
            styles.popupToast,
            popup.type === "danger" ? styles.popupDanger : styles.popupSuccess,
          ]}
        >
          <MaterialIcons
            name={popup.type === "danger" ? "delete-forever" : "check-circle"}
            size={20}
            color="#fff"
          />
          <Text style={styles.popupText}>{popup.message}</Text>
        </View>
      )}

      <Text style={styles.title}>TaskFlow</Text>

      {/* INPUT ROW */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Task"
          placeholderTextColor="#A0AABF"
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <MaterialIcons name="add" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* TASK LIST */}
      {tasks.map((item) => (
        <View key={item.id} style={styles.taskRow}>
          {/* TOGGLE CHECKBOX */}
          <TouchableOpacity onPress={() => toggleTask(item)}>
            <MaterialIcons
              name={item.completed ? "check-box" : "check-box-outline-blank"}
              size={22}
              color={item.completed ? "#2E5BBA" : "#5A6472"}
            />
          </TouchableOpacity>

          {/* TASK TITLE */}
          <Text style={[styles.taskText, item.completed && styles.done]}>
            {item.title}
          </Text>

          {/* ACTIONS ROW */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={() => handleEdit(item)}
              style={styles.actionButton}
            >
              <MaterialIcons name="edit" size={20} color="#2E5BBA" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => confirmDelete(item.id)}
              style={styles.actionButton}
            >
              <MaterialIcons name="delete" size={20} color="#E53935" />
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* EDIT MODAL */}
      <Modal visible={editVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Task</Text>
            <TextInput
              style={styles.input}
              value={editTitle}
              onChangeText={setEditTitle}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.btn, styles.btnCancel]}
                onPress={() => setEditVisible(false)}
              >
                <Text style={styles.btnTextCancel}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.btnSave]}
                onPress={updateTask}
              >
                <Text style={styles.btnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        visible={deleteModalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Delete Task?</Text>
            <Text style={styles.modalSubText}>
              Are you sure you want to remove this task permanently?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.btn, styles.btnCancel]}
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={styles.btnTextCancel}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.btnDelete]}
                onPress={deleteTask}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2A44",
    marginBottom: 20,
  },
  popupToast: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    zIndex: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  popupSuccess: {
    backgroundColor: "#2E7D32",
  },
  popupDanger: {
    backgroundColor: "#C62828",
  },
  popupText: {
    color: "#FFFFFF",
    fontWeight: "600",
    marginLeft: 8,
    fontSize: 14,
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 24,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    padding: 12,
    marginRight: 10,
    color: "#1F2A44",
    fontSize: 15,
  },
  addButton: {
    backgroundColor: "#2E5BBA",
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
  },
  taskText: {
    flex: 1,
    fontSize: 15,
    color: "#333333",
    marginLeft: 10,
  },
  done: {
    textDecorationLine: "line-through",
    color: "#A0AABF",
  },
  actionRow: {
    flexDirection: "row",
  },
  actionButton: {
    marginLeft: 14,
    padding: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 24,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2A44",
    marginBottom: 16,
  },
  modalSubText: {
    fontSize: 14,
    color: "#5A6472",
    marginBottom: 20,
    lineHeight: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginLeft: 10,
  },
  btnCancel: {
    backgroundColor: "#F5F5F5",
  },
  btnSave: {
    backgroundColor: "#2E5BBA",
  },
  btnDelete: {
    backgroundColor: "#E53935",
  },
  btnText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  btnTextCancel: {
    color: "#5A6472",
    fontWeight: "600",
  },
});
