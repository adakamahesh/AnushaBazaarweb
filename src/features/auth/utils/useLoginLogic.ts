import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';

import { useLoginMutation, useVerifyOtpMutation } from '@features/auth/api/authApi';
import { setCredentials } from '@features/auth/authSlice';
import { useAppDispatch } from '@app/hooks';
import { showSnackbar } from '@components/snackbarUtils';
import { LoginRequest } from '@types/auth';

export const useLoginLogic = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [login] = useLoginMutation();
  const [verifyOtp, { isLoading: verifyOtpLoading }] = useVerifyOtpMutation();

  const [step, setStep] = useState<'login' | 'otp'>('login');
  const [loginData, setLoginData] = useState<LoginRequest>({ email: '', password: '' });
  const isLoginDisabled = !loginData.email.trim() || !loginData.password.trim();
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isPasswordExpired, setIsPasswordExpired] = useState(false);

  // Autofill handler
  useEffect(() => {
    const handler = (e: AnimationEvent) => {
      if (e.animationName === 'autofillStart') {
        const email = (document.querySelector('input[type="email"]') as HTMLInputElement)?.value;
        const password = (document.querySelector('input[type="password"]') as HTMLInputElement)
          ?.value;

        setLoginData({ email, password });
      }
    };

    document.addEventListener('animationstart', handler);
    return () => document.removeEventListener('animationstart', handler);
  }, []);

  const onchangeHandler = (e: any) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: any) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      setError('Please enter both email and password');
      return;
    }

    setIsLoginLoading(true);

    try {
      const res: any = await login(loginData).unwrap();

      if (res.status_code === 200) {
        setError('');
        setStep('otp');
      } else {
        setIsPasswordExpired(res.is_expired);
        setError(res.message);
      }
    } catch (err: any) {
      console.log('Login failed', err.data.detail);
      setError(err.data.detail);
    }

    setIsLoginLoading(false);
  };

  const handleLoginSuccess = async (otp: string) => {
    try {
      const res: any = await verifyOtp({ email: loginData.email, otp }).unwrap();

      if (res.status_code === 200) {
        setStep('otp');
        dispatch(setCredentials({ token: res.access_token, user: res.user }));
        const expiryDate = new Date(res.user.token_expires_at);
        Cookies.set('token', res.access_token, { expires: expiryDate });
        Cookies.set('sessionid', res.session_key, { expires: expiryDate });
        showSnackbar({
          message: 'Login Successful',
          severity: 'success',
        });
        navigate('/');
      }
    } catch (err: any) {
      showSnackbar({ message: err.data.detail, severity: 'error' });
    }
  };

//   const handleLoginSuccess = async (otp: string) => {
//   try {
//     const res: any = await verifyOtp({
//       email: loginData.email,
//       otp,
//     }).unwrap();

//     if (res.status_code === 200) {
//       dispatch(
//         setCredentials({
//           token: res.access_token,
//           user: res.user,
//         })
//       );

//       showSnackbar({
//         message: 'Login Successful',
//         severity: 'success',
//       });

//       navigate('/');
//     }
//   } catch (err: any) {
//     showSnackbar({
//       message: err.data?.detail || 'Invalid OTP',
//       severity: 'error',
//     });
//   }
// };


  const forgotResetHandler = () => {
    navigate(`/forgot-password/${isPasswordExpired ? 'reset' : 'forgot'}`);
  };

  const handleResendOTP = () => {
    console.log('Resend OTP clicked');
  };

  //   const getLoginButtonLabel = () =>
  //     !loginData.email || !loginData.password ? 'Login' : isLoginLoading ? 'Logging in...' : 'Login';

  return {
    step,
    loginData,
    error,
    showPassword,
    isLoginLoading,
    verifyOtpLoading,
    isPasswordExpired,
    onchangeHandler,
    handleBackToLogin: () => setStep('login'),
    handleLogin,
    handleLoginSuccess,
    handleResendOTP,
    isLoginDisabled,
    forgotResetHandler,
    // getLoginButtonLabel,
    setShowPassword,
  };
};
