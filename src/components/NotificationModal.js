import React from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList } from 'react-native';

export default function NotificationModal({ visible, onClose, onViewAll }) {
  const notifications = [
    { id: 1, text: "New notification 1" },
    { id: 2, text: "New notification 2" },
    { id: 3, text: "New notification 3" },
    { id: 4, text: "New notification 4" },
    { id: 5, text: "New notification 5" },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={{
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
        padding: 20,
      }}>
        <View style={{
          backgroundColor: "#fff",
          borderRadius: 10,
          padding: 20,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10
          }}>
            Notifications
          </Text>

          <FlatList
            data={notifications}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <Text style={{ paddingVertical: 6 }}>{item.text}</Text>
            )}
          />

          <TouchableOpacity
            onPress={onViewAll}
            style={{ marginTop: 10 }}
          >
            <Text style={{
              color: "#1976D2",
              fontWeight: "600",
              textAlign: "center"
            }}>
              View All →
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onClose}
            style={{ marginTop: 15 }}
          >
            <Text style={{
              color: "red",
              fontWeight: "600",
              textAlign: "center"
            }}>
              Close
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
