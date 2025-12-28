import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name : 'movies',
    initialState:{
        items:[],
        allItems:[],
        allYears:[],
        loading:false,
        keyword:'',
        year:'',
        page:1,
        selectedMovie:null,
        rating:{},
        totalResults:0,
    },

    reducers:{
        setLoading:(state)=>{
            state.loading = true
        },


        setMovie:(state,action)=>{
            state.items = action.payload.items || [],
            state.allItems = [...state.allItems,...(action.payload.items || [])]
            state.totalResults = action.payload.totalResults,
            state.loading = false,
            state.allYears = [...new Set(state.allItems.map(movie=>movie.Year))]
        },

        setSelectedMovie:(state,action)=>{
            state.selectedMovie = action.payload,
            state.loading = false
        },

        setKeyword:(state,action)=>{
            const keyword = action.payload
            state.keyword = keyword

            if(keyword === " "){
                state.items = state.allItems
            }else{
                state.items = state.allItems.filter((item)=>item.Title.toLowerCase().includes(keyword))
            }
        },

        setYear:(state,action)=>{
            const year = action.payload
            state.year = year
            if(year === ""){
                state.items = state.allItems
            }else{
                state.items = state.allItems.filter((item)=>item.Year === year)
            }
        },

        setRating:(state,action)=>{
            
            const movieRating = action.payload
            const storedRatings = JSON.parse(localStorage.getItem("movieRatings")) || [];
            // Add new rating (deduplicate by id if needed)
            //const updatedRatings = [...storedRatings.filter(r => r.id !== movieRating.id), movieRating];
            const updatedRatings = [...storedRatings.filter(r => r.id !== movieRating.id), movieRating];
            // Save back to localStorage
            localStorage.setItem("movieRatings", JSON.stringify(updatedRatings));
            state.rating = updatedRatings
        },

        setPage:(state,action)=>{
            state.page = action.payload
        }
    }
});

export const{setLoading,setKeyword,setMovie,setSelectedMovie,setRating,setYear,setPage} = movieSlice.actions
export default movieSlice.reducer