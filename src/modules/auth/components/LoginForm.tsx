
/*
 * ========================================
 * LOGIN FORM
 * ========================================
 */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useParams } from "react-router-dom";

import { useLanguage } from "../../../core/providers/LanguageProvider";
import { useToast } from "../../../core/components/ui/Toast";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../../../core/components/forms";

import { Input } from "../../../core/components/ui/Input";
import { Button } from "../../../core/components/ui/Button";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

const loginSchema = z.object({
  email: z.string(),
  password: z.string(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSubmit?: (data: LoginFormValues) => void;
  isLoading?: boolean;
}

const LoginForm = ({ onSubmit, isLoading = false }: LoginFormProps) => {
  const { guard } = useParams();
  const { direction } = useLanguage();
  const isRTL = direction === "rtl";

  const toast = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleSubmit = (data: LoginFormValues) => {
    if (onSubmit) {
      onSubmit(data);
    } else {
      toast.toast({
        title: isRTL ? "جاري تسجيل الدخول..." : "Logging in...",
        message: isRTL ? "تم تسجيل الدخول بنجاح" : "Login successful",
        variant: "success",
      });

      console.log("Login data:", data);
    }
  };

  return (
    <Form form={form} onSubmit={handleSubmit}>
      {/* ===== Email ===== */}
      <FormField name="email">
        <FormItem>
          <FormLabel required>
            {isRTL ? "البريد الإلكتروني" : "Email"}
          </FormLabel>

          <FormControl>
            <Input
              type="email"
              placeholder="example@email.com"
              leftIcon={<Mail size={18} />}
              autoComplete="email"
              {...form.register("email")}
            />
          </FormControl>

          <FormMessage />
        </FormItem>
      </FormField>

      {/* ===== Password ===== */}
      <FormField name="password">
        <FormItem>
          <FormLabel required>
            {isRTL ? "كلمة المرور" : "Password"}
          </FormLabel>

          <FormControl>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder={
                isRTL ? "أدخل كلمة المرور" : "Enter your password"
              }
              leftIcon={<Lock size={18} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "var(--color-text-muted, #94a3b8)",
                    padding: 0,
                  }}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              }
              autoComplete="current-password"
              {...form.register("password")}
            />
          </FormControl>

          <FormMessage />
        </FormItem>
      </FormField>

      {/* ===== Forgot Password ===== */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <Link
          to={`/auth/${guard}/forgot-password`}
          style={{
            fontSize: "var(--font-size-sm, 14px)",
            color: "var(--color-primary, #3b82f6)",
            textDecoration: "none",
            fontWeight: "var(--font-weight-medium, 500)",
            transition: "color 0.2s ease",
          }}
        >
          {isRTL ? "نسيت كلمة المرور؟" : "Forgot password?"}
        </Link>
      </div>

      {/* ===== Submit Button ===== */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={isLoading}
      >
        {isRTL ? "تسجيل الدخول" : "Log In"}
      </Button>
    </Form>
  );
};

export default LoginForm;
