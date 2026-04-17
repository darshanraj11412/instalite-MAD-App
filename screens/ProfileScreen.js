import React from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';

export default function ProfileScreen() {

  const posts = [
    { id: '1', image: require('../assets/post1.jpg') },
    { id: '2', image: require('../assets/post2.jpg') },
    { id: '3', image: require('../assets/post3.jpg') },
    { id: '4', image: require('../assets/post4.jpg') },
    { id: '5', image: require('../assets/post5.jpg') },
    { id: '6', image: require('../assets/post1.jpg') }
  ];

  return (
    <View style={styles.container}>

      {/* PROFILE HEADER */}
      <View style={styles.header}>
        <Image
          source={require('../assets/profile.png')}
          style={styles.profileImage}
        />
        <Text style={styles.username}>john_doe</Text>
      </View>

      {/* GRID */}
      <FlatList
        data={posts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={item.image} style={styles.gridImage} />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    alignItems: 'center',
    padding: 20
  },
  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  gridImage: {
    width: '33%',
    height: 120
  }
});