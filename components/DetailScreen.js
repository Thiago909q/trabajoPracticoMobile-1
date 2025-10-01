import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function DetailScreen({ route }) {
  const { movie } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
        style={styles.poster}
      />
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.overview}>{movie.overview}</Text>

    <View style={styles.extra}>
        <View style={styles.extraItem}>
            <MaterialIcons name="calendar-today" size={25} color="#0400f8ff" />
            <Text style={styles.extraText}>{movie.release_date}</Text>
        </View>
        <View style={styles.extraItem}>
            <MaterialIcons name="schedule" size={25} color="#ffffffff" />
            <Text style={styles.extraText}>{movie.runtime} min</Text>
        </View>
            <View style={styles.extraItem}>
                <MaterialIcons name="star" size={25} color="#ffee02ff" />
                <Text style={styles.extraText}>{movie.vote_average}</Text>
            </View>
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000ff',
    alignItems: 'center',
    padding: 20,
    textcolor: '#fff',
  },
  poster: {
    width: 250,
    height: 350,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#fff',
  },
  overview: {
    fontSize: 17,
    marginBottom: 20,
    textAlign: 'justify',
    color: '#fff',
  },
 extra: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: '100%',
  marginTop: 20,
  
},
extraItem: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 7, 

},
extraText: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#fff',
},

});
