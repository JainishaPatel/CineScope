export const getMovieDetails = async ({ params }) => {
    const API = `/api/movies/${params.movieID}`;
    try {
        const response = await fetch(API);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error);
    }
};
