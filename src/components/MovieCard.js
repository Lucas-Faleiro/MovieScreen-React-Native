import { Image, Text, View } from "react-native-web";


const MovieCard = ({ movie }) => {
    return (
        <View style={{ margin: 10, padding: 10, backgroundColor: '#fff', borderRadius: 5 }}>
            <Image 
                source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }} 
                style={{ width: '100%', height: 300, borderRadius: 5 }} 
            />
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 10 }}>{movie.title}</Text>
            <Text style={{ color: '#666', marginTop: 5 }}>{movie.release_date}</Text>
        </View>
    )
};

export default MovieCard;