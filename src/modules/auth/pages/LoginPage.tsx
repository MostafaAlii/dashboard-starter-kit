
import { useState } from "react";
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
      toast.toast({
        title: isRTL ? "فشل تسجيل الدخول" : "Login failed",
        message:
          error instanceof Error
            ? error.message
            : isRTL
              ? "تأكد من بيانات الدخول وحاول مرة أخرى"
              : "Please check your credentials and try again.",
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
