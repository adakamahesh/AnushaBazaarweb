import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import Cookies from 'js-cookie';
import { logoutUser } from '@features/auth/authSlice';

// -------------------- BASE QUERY WRAPPER --------------------
const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  const rawBaseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      headers.set('Authorization', `Bearer ${Cookies.get('token') || ''}`);
      headers.set('sessionid', Cookies.get('sessionid') || '');
      return headers;
    },
  });

  const result = await rawBaseQuery(args, api, extraOptions);

  if (result?.error?.status === 403 || result?.error?.status === 401) {
    // Cookies.remove('token');
    // Cookies.remove('sessionid');
    // api.dispatch(logoutUser());
    // window.location.href = '/login';
    // console.log("Unauthorized (ignored in local mode)");
    console.log("🚨 401 detected — ignoring in development mode");
  }

  return result;
};

// -------------------- PUBLIC API EXPORTS --------------------
export const baseApi = createApi({
  reducerPath: 'baseApiWithoutAuth',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['User'],
  endpoints: () => ({}),
});

export const baseApiWithAuth = createApi({
  reducerPath: 'baseApiWithAuth',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Dashboard'],
  endpoints: () => ({}),
});

// // src/api/baseApi.ts
// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// import Cookies from 'js-cookie';
// import { logoutUser } from '@features/auth/authSlice';
// import { persistor } from '@app/store';

// // -------------------- BASE QUERY WRAPPER --------------------
// const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
//   const rawBaseQuery = fetchBaseQuery({
//     baseUrl: import.meta.env.VITE_API_BASE_URL,
//     prepareHeaders: (headers) => {
//       headers.set('Content-Type', 'application/json');
//       headers.set('Authorization', `Bearer ${Cookies.get('token')}`);
//       headers.set('sessionid', Cookies.get('sessionid') || '');
//       return headers;
//     },
//   });

//   const result = await rawBaseQuery(args, api, extraOptions);
//   if (result?.error?.status === 403 || result?.error?.status === 401) {
//     Cookies.remove('token');
//     Cookies.remove('sessionid');
//     api.dispatch(logoutUser());
//     persistor.purge();
//     window.location.href = '/login';
//   }

//   return result;
// };

// // -------------------- PUBLIC API EXPORTS --------------------
// export const baseApi = createApi({
//   reducerPath: 'baseApiWithoutAuth',
//   baseQuery: fetchBaseQuery({
//     baseUrl: import.meta.env.VITE_API_BASE_URL,
//     prepareHeaders: (headers) => {
//       headers.set('Content-Type', 'application/json');
//       return headers;
//     },
//   }),
//   tagTypes: ['User'],
//   endpoints: () => ({}),
// });

// export const baseApiWithAuth = createApi({
//   reducerPath: 'baseApiWithAuth',
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ['Dashboard'],
//   endpoints: () => ({}),
// });
