export const getMoviesData = async () => {
    const API = "/api/movies";
    try {
        const response = await fetch(API);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error);
    }
};

/*
export const getMoviesData = async()=> {
    const API = `http://www.omdbapi.com/?i=tt3896198&apikey=${import.meta.env.VITE_API_KEY}`;
    try{
        const response = await fetch(API);
        const data = await response.json();
        return data;
    }catch(error) {
        console.log(error)
    }
}
*/
