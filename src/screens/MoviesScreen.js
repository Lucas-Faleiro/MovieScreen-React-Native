import { View, Text, FlatList, ActivityIndicator, TextInput } from "react-native-web"
import { getMovies } from "../data/api";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const MoviesScreen = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);

            if(searchQuery.length > 0) {
                setMovies([]);
                setPage(1);
            }

            
            const moviesList = await getMovies(page, searchQuery);
            
            if (movies) {
                const filteredMovies = moviesList.results.filter((movie) => !movies.some((movieItem) => movieItem.id === movie.id));
                moviesList.results = filteredMovies;
            }
            
            setMovies((prev) => [...prev, ...moviesList.results]);
            setLoading(false);
        }
        fetchMovies();
    }, [page, searchQuery]);

    // console.log(searchQuery);
    

  return (
    <View style={{ flex: 1 }} >
        <Text>Movies Screen</Text>
        <TextInput 
            placeholder="Search movies..." 
            style={{ height: 40, borderColor: 'gray', borderWidth: 1, margin: 10, paddingLeft: 10 }}
            value={searchQuery}
            onChangeText={text => setSearchQuery(text)}
        />
        {movies.length === 0 && !loading ? <ActivityIndicator size="large" color="#0000ff" /> : <FlatList
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => (
                <MovieCard movie={item} />
            )}
            onEndReached={() => setPage(prev => prev + 1)}
        />}
        {loading && <ActivityIndicator size="large" color="#0000ff" />}
    </View>
    )
}

export default MoviesScreen;