import { baseApi } from '@api/baseApi';

export interface LoginRequest {
  email: string;
  password: string;
}

let generatedOtp = '123456'; // Demo OTP

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // ✅ LOCAL LOGIN MOCK
    login: builder.mutation<any, LoginRequest>({
      async queryFn(body) {
        await new Promise((resolve) => setTimeout(resolve, 800));

        if (body.email === 'admin@gmail.com' && body.password === '1234') {
          return {
            data: {
              status_code: 200,
              message: 'OTP sent successfully',
              is_expired: false,
            },
          };
        }

        return {
          data: {
            status_code: 400,
            message: 'User account is not found.',
            is_expired: false,
          },
        };
      },
    }),

    // ✅ LOCAL OTP VERIFY MOCK
    verifyOtp: builder.mutation<any, { email: string; otp: string }>({
      async queryFn(body) {
        await new Promise((resolve) => setTimeout(resolve, 800));

        if (body.otp === generatedOtp) {
          return {
            data: {
              status_code: 200,
              access_token: 'fake-jwt-token',
              session_key: 'fake-session-key',
              user: {
                id: '1',
                email: body.email,
                name: 'Admin User',
                token_expires_at: new Date(
                  Date.now() + 60 * 60 * 1000
                ).toISOString(),
              },
            },
          };
        }

        return {
          error: {
            status: 400,
            data: { detail: 'Invalid OTP' },
          },
        };
      },
    }),

  }),
  overrideExisting: false,
});

export const {
  useLoginMutation,
  useVerifyOtpMutation,
} = userApi;

// import { baseApi } from '@api/baseApi';

// // Define the request type
// export interface LoginRequest {
//   email: string;
//   password: string;
// }

// // Define the response type (e.g., a login response that could include a token or user data)
// export interface LoginResponse {
//   token: string; // Example: authentication token
//   user: {
//     id: string;
//     email: string;
//     name: string;
//   };
// }

// interface ResetPasswordRequest {
//   email: string;
//   old_password: string;
//   new_password: string;
// }

// // Define your API endpoints with proper types
// export const userApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     // Login mutation
//     login: builder.mutation<LoginResponse, LoginRequest>({
//       query: (body) => ({
//         url: '/login',
//         method: 'POST',
//         body: {
//           ...body,
//           is_web: true,
//         },
//       }),
//     }),
//     verifyOtp: builder.mutation<LoginResponse, { email: string; otp: string; verify?: boolean }>({
//       query: (body) => ({
//         url: '/validateotp',
//         method: 'POST',
//         body: {
//           ...body,
//           is_web: true,
//         },
//       }),
//     }),
//     generateOtp: builder.mutation<any, any>({
//       query: (body) => ({
//         url: '/login',
//         method: 'POST',
//         body: {
//           ...body,
//           is_web: true,
//         },
//       }),
//     }),
//     resetPassword: builder.mutation<any, ResetPasswordRequest>({
//       query: (body) => ({
//         url: '/reset-password',
//         method: 'POST',
//         body: {
//           ...body,
//           is_web: true,
//         },
//       }),
//     }),
//   }),
//   overrideExisting: false,
// });

// // Export hooks for components to use
// export const {
//   useLoginMutation,
//   useVerifyOtpMutation,
//   useResetPasswordMutation,
//   useGenerateOtpMutation,
// } = userApi;
