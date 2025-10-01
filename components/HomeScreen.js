import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

const API_KEY = "be782f4a199b9f7673f79ef6bc0714e4"; 
const MOVIE_ID = "870028";    

export default function HomeScreen({ navigation }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${MOVIE_ID}?api_key=${API_KEY}&language=es-ES`)
      .then(res => res.json())
      .then(data => setMovie(data))
      .catch(err => console.error(err));
  }, []);

  if (!movie) return <Text>Cargando...</Text>;

 return (
  <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate("Detalle", { movie })}>
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
          style={[styles.poster, { alignSelf: 'center' }]} // <-- centrado horizontal
        />
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.overview}>
          {movie.overview.substring(0, 120)}...
        </Text>
      </TouchableOpacity>
    </View>
  </ScrollView>
);
}
const styles = StyleSheet.create({
  container: {
    flex: 1,                 
    justifyContent: 'center', 
    alignItems: 'center',     
    padding: 20,
    backgroundColor: '#000000ff',
  },
  poster: {
    width: 250,
    height: 350,
    borderRadius: 20,
    marginBottom: 20,
    
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#fff',
  },
  overview: {
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',
  },
});