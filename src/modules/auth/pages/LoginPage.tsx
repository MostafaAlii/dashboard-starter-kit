import { useState } from "react";
import axios from "axios";
import type { ApiErrorPayload } from "../../../core/api";
import { Navigate, useParams } from "react-router-dom";

import { useLanguage } from "../../../core/providers/LanguageProvider";
import { useToast } from "../../../core/components/ui/Toast";

import AuthBackground from "../components/AuthBackground";
import AuthCard from "../components/AuthCard";
import LoginForm from "../components/LoginForm";

import { isAuthGuard } from "../config/auth-guards";
import { useAuth } from "../hooks/useAuth";

const LoginPage = () => {
  const { direction } = useLanguage();
  const { guard } = useParams();

  const { login } = useAuth();
  const toast = useToast();

  const [isLoading, setIsLoading] = useState(false);

  if (!guard || !isAuthGuard(guard)) {
    return <Navigate to="/auth/admin/login" replace />;
  }

  const isRTL = direction === "rtl";

  const handleLogin = async (values: {
    email: string;
    password: string;
  }) => {
    try {
      setIsLoading(true);

      await login(guard, {
        email: values.email,
        password: values.password,
      });
    
    } catch (error) {
      let errorMessage = isRTL
        ? "حدث خطأ أثناء تسجيل الدخول، حاول مرة أخرى."
        : "An error occurred during login. Please try again.";

      if (axios.isAxiosError<ApiErrorPayload>(error)) {
        const response = error.response?.data;

        // Prefer field validation messages over the general message.
        const validationMessages = Object.values(
          response?.errors ?? {}
        ).flat();

        errorMessage =
          validationMessages[0] ||
          response?.message ||
          errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.toast({
        title: isRTL ? "فشل تسجيل الدخول" : "Login failed",
        message: errorMessage,
        variant: "error",
      });
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <AuthBackground>
      <AuthCard
        title={isRTL ? "مرحباً بعودتك! 👋" : "Welcome back! 👋"}
        subtitle={
          isRTL
            ? "سجل الدخول إلى حسابك"
            : "Log in to your account"
        }
      >
        <LoginForm
          onSubmit={handleLogin}
          isLoading={isLoading}
        />
      </AuthCard>
    </AuthBackground>
  );
};

export default LoginPage;
