import { createSlice } from "@reduxjs/toolkit";

const userslice=createSlice({
    name:'learn',
    initialState:{
        info:null,
        token:null,
        role:null,
        userId:null
    },
    reducers:{
        logingin:(state,action)=>{
            state.info=action.payload
            state.token=action.payload.token
            state.role=action.payload.userdetailes.role
            state.userId=action.payload.userdetailes.id
        },

        logout:(state,action)=>{
            state.info=null;
        }
    }
})

export const {logingin,logout}=userslice.actions
export default userslice.reducer
