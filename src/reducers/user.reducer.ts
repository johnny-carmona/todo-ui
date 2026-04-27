import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../shared/interfaces/user.interface';
import { RootState } from '../store/store';

const initialState: User = {
  name: '',
  lastName: '',
  email: '',
  loggedIn: false
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    storeUser: (state, action: PayloadAction<User>) => {
      state = action.payload;
    }
  }
});

export const { storeUser } = userSlice.actions;
export default userSlice.reducer;
export const selectUser = (state: RootState) => state.user;


