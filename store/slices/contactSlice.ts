import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ContactState {
  isSubmitting: boolean;
  submitSuccess: boolean;
  submitError: string | null;
}

const initialState: ContactState = {
  isSubmitting: false,
  submitSuccess: false,
  submitError: null,
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    setSubmitSuccess: (state, action: PayloadAction<boolean>) => {
      state.submitSuccess = action.payload;
      if (action.payload) {
        state.submitError = null;
      }
    },
    setSubmitError: (state, action: PayloadAction<string | null>) => {
      state.submitError = action.payload;
      if (action.payload) {
        state.submitSuccess = false;
      }
    },
    resetContactState: (state) => {
      state.isSubmitting = false;
      state.submitSuccess = false;
      state.submitError = null;
    },
  },
});

export const { setSubmitting, setSubmitSuccess, setSubmitError, resetContactState } = contactSlice.actions;
export default contactSlice.reducer;
