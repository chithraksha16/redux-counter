import { createSlice } from "@reduxjs/toolkit";


const nameSlice=createSlice({
    name:"name",
    initialState:{
        value:""
    },
    reducers:{
        addName:(state,action)=>{
            state.value = action.payload
        }
        ,resetName:state=>{
            state.value=""
        }
    }
})

export const {addName,resetName}=nameSlice.actions
export default nameSlice.reducer