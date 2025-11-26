import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { getMovies } from "../data/api";
import { useCallback, useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { debounce } from "lodash";

const MoviesScreen = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [inputValue, setInputValue] = useState("");

  const debouncedSearch = useCallback(
    debounce((text) => {
      setSearchQuery(text);
      setMovies([]);
      setPage(1);
    }, 500),
    []
  );

  const handleSearchChange = (text) => {
    setInputValue(text);
    debouncedSearch(text);
  };

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);

      const moviesList = await getMovies(page, searchQuery);

      setMovies((prev) => [
        ...prev,
        ...moviesList.results.filter(
          (movie) => !prev.some((movieItem) => movieItem.id === movie.id)
        ),
      ]);
      setLoading(false);
    };
    fetchMovies();
  }, [page, searchQuery]);

  // console.log(searchQuery);

  return (
    <View style={{ flex: 1 }}>
      <Text>Movies Screen</Text>
      <TextInput
        placeholder="Search movies..."
        style={{
          height: 40,
          borderColor: "gray",
          borderWidth: 1,
          margin: 10,
          paddingLeft: 10,
        }}
        value={inputValue}
        onChangeText={handleSearchChange}
      />
      {movies.length === 0 && !loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <MovieCard movie={item} />}
          onEndReached={() => setPage((prev) => prev + 1)}
        />
      )}
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
    </View>
  );
};

export default MoviesScreen;
