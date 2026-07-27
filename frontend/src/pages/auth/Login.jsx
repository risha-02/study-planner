import { Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";



function Login() {
  const navigate = useNavigate();
  const { fetchUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await loginUser(data);
      toast.success(res.data.message || "Login Successful");
      await fetchUser();
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Welcome back 👋
          </h2>
          <p className="mt-2 text-sm text-ink-500">
            Login to continue your study journey.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <Input
            label="Email"
            type="email"
            icon={Mail}
            autoComplete="email"
            error={errors.email?.message}
            {...register("email", { required: "Email is required" })}
          />

          <Input
            label="Password"
            type="password"
            icon={Lock}
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password", { required: "Password is required" })}
          />

          

          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? "Signing In..." : "Login"}
          </Button>
        </form>

        

        <p className="mt-7 text-center text-sm text-ink-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-primary hover:text-primary-2">
            Register
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;
