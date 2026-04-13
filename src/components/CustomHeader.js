import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import NotificationModal from '../components/NotificationModal';
import { useNavigation } from '@react-navigation/native';

export default function CustomHeader({ title, onMenuPress }) {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();

  const openNotifications = () => setModalVisible(true);
  const closeNotifications = () => setModalVisible(false);

const goToNotificationPage = () => {
  setModalVisible(false);
  const parentNav = navigation.getParent(); 
  parentNav?.replace('Notifications');
};



  return (
    <>
      <SafeAreaView style={{ backgroundColor: '#1976D2' }}>
        <View
          style={{
            height: 56,
            backgroundColor: '#1976D2',
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 12,
          }}
        >
          <TouchableOpacity onPress={onMenuPress} style={{ marginRight: 12 }}>
            <Icon name="menu" size={26} color="#fff" />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: '#fff',
                fontSize: 18,
                fontWeight: '600',
                textAlign: 'center',
              }}
            >
              {title}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity style={{ marginRight: 12 }} onPress={openNotifications}>
              <Icon name="notifications" size={22} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity>
              <Icon name="chat" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      <NotificationModal
        visible={modalVisible}
        onClose={closeNotifications}
        onViewAll={goToNotificationPage}
      />
    </>
  );
}
