import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native'; 

export default function NotificationScreen({ navigation }) {
  const allNotifications = [
    { id: 1, text: "New notification 1" },
    { id: 2, text: "New notification 2" },
    { id: 3, text: "New notification 3" },
    { id: 4, text: "New notification 4" },
    { id: 5, text: "New notification 5" },
    { id: 6, text: "Older notification 6" },
    { id: 7, text: "Older notification 7" },
  ];

  useFocusEffect(
    React.useCallback(() => {
      const unsubscribe = navigation.addListener('tabPress', () => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Dashboard' }],
        });
      });

      return unsubscribe;
    }, [navigation])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1976D2' }}>
      <View style={styles.header}>
     <TouchableOpacity onPress={() => navigation.replace("Dashboard")} style={{ marginRight: 12 }}>
        <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Notifications</Text>
      </View>

      <View style={styles.content}>
        <FlatList
          data={allNotifications}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text>{item.text}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    backgroundColor: '#1976D2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16
  },
  headerText: {
    flex: 1,
    color: '#fff',
    fontSize: 18,
    fontWeight: '600'
  },
  content: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingTop: 10
  },
  item: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
    borderRadius: 6
  }
});
