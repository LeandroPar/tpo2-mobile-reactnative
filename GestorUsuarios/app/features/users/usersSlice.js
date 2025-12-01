import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = {
  items: [],
  status: 'idle',
  error: null,
};

//Thunk fetchUsers
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    //Limpieza de datos
    await AsyncStorage.clear();

    const response = await fetch(
      'https://reqres.in/api/users?page=1', 
      {
        headers: {
            'x-api-key': 'reqres-free-v1'
        }
      }
    );
    if (!response.ok) {
      throw new Error('Error al obtener usuarios');
    }
    const data = await response.json();
    return data.data;
  }
);

//Thunk addUser
export const addUser = createAsyncThunk(
  'users/addUser',
  async (newUser) => {
    const response = await fetch(
      'https://reqres.in/api/users',
      {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'x-api-key': 'reqres-free-v1' 
        },
        body: JSON.stringify(newUser),
      }
    );
    if (!response.ok) {
      throw new Error('Error al crear el usuario');
    }
    
    const data = await response.json();
    return data;
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items.unshift(action.payload);
      })
      .addCase(addUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default usersSlice.reducer;
