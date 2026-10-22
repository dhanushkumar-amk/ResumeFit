"use client";

import React, { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { store } from '../store/store';
import { login, setLoading } from '../store/authSlice';
import api from '../configs/api';
import { Toaster } from 'react-hot-toast';
import CustomToast from './CustomToast';

function AuthInitializer({ children }) {
  const dispatch = useDispatch();

  const getUserData = async () => {
    try {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
          const { data } = await api.get('/api/users/data', {
            headers: { Authorization: token },
          });
          if (data.user) {
            dispatch(login({ token, user: data.user }));
          }
          dispatch(setLoading(false));
        } else {
          dispatch(setLoading(false));
        }
      }
    } catch (error) {
      dispatch(setLoading(false));
      console.log(error.message);
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <>
      <Toaster position="top-right">
        {(t) => <CustomToast t={t} />}
      </Toaster>
      {children}
    </>
  );
}

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <AuthInitializer>{children}</AuthInitializer>
    </Provider>
  );
}
