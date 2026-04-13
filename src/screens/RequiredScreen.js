import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import CustomHeader from '../components/CustomHeader';


const REQS = [
{ id: '1', title: 'ID Proof', status: 'Submitted' },
{ id: '2', title: 'Address Proof', status: 'Pending' },
{ id: '3', title: 'Signed Offer Letter', status: 'Submitted' },
];


export default function RequiredScreen({ navigation }) {
return (
<View style={{ flex: 1 }}>
<CustomHeader title="Required For All" onMenuPress={() => navigation.openDrawer()} />
<View style={{ padding: 16 }}>
<FlatList
data={REQS}
keyExtractor={(i) => i.id}
renderItem={({ item }) => (
<View style={{ padding: 12, backgroundColor: '#fff', borderRadius: 8, marginBottom: 10 }}>
<Text style={{ fontWeight: '600' }}>{item.title}</Text>
<Text>Status: {item.status}</Text>
{item.status === 'Pending' && (
<TouchableOpacity style={{ marginTop: 8 }}>
<Text style={{ color: '#1976D2' }}>Upload</Text>
</TouchableOpacity>
)}
</View>
)}
/>
</View>
</View>
);
}