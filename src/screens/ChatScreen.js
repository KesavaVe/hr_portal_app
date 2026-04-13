import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";

const MOCK_MESSAGES = [
  { id: 1, from: "Manager", text: "Please update your timesheet today.", time: "09:10 AM", mine: false },
  { id: 2, from: "You", text: "Sure, I will complete it by EOD.", time: "09:12 AM", mine: true },
  { id: 3, from: "HR Bot", text: "Your leave balance has been updated.", time: "10:05 AM", mine: false },
];

export default function ChatScreen({ navigation }) {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text.trim()) return;

    const m = {
      id: Date.now(),
      from: "You",
      text,
      time: "Now",
      mine: true,
    };

    setMessages([...messages, m]);
    setText("");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader title="Chat" onMenuPress={() => navigation.openDrawer()} />

      <View style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1, padding: 12 }}
          contentContainerStyle={{ paddingBottom: 12 }}
        >
          {messages.map((m) => (
            <View
              key={m.id}
              style={[
                styles.msgBubble,
                m.mine ? styles.msgMine : styles.msgOther,
              ]}
            >
              {!m.mine && (
                <Text style={styles.msgFrom}>{m.from}</Text>
              )}
              <Text style={styles.msgText}>{m.text}</Text>
              <Text style={styles.msgTime}>{m.time}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Input box */}
        <View style={styles.inputRow}>
          <TouchableOpacity style={styles.iconBtn}>
            <Icon name="attach-file" size={20} color="#555" />
          </TouchableOpacity>
          <TextInput
            style={styles.msgInput}
            placeholder="Type a message..."
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Icon name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  msgBubble: {
    maxWidth: "80%",
    padding: 10,
    borderRadius: 12,
    marginVertical: 4,
  },
  msgMine: {
    backgroundColor: "#1976D2",
    alignSelf: "flex-end",
    borderBottomRightRadius: 2,
  },
  msgOther: {
    backgroundColor: "#fff",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 2,
  },
  msgFrom: {
    fontSize: 11,
    color: "#555",
    marginBottom: 2,
  },
  msgText: {
    fontSize: 14,
    color: "#fff",
  },
  msgTime: {
    fontSize: 10,
    color: "#e0e0e0",
    marginTop: 4,
    alignSelf: "flex-end",
  },
  inputRow: {
    flexDirection: "row",
    padding: 8,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    alignItems: "center",
  },
  iconBtn: {
    padding: 6,
  },
  msgInput: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    marginHorizontal: 6,
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: "#1976D2",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
});
