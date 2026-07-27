import { User, Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { registerUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

function Register() {
  const navigate = useNavigate();
  const { fetchUser } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const payload = { name: data.name, email: data.email, password: data.password };
      const res = await registerUser(payload);
      toast.success(res.data.message || "Account created successfully!");
      await fetchUser();
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <StepDot active />
            <StepBar />
            <StepDot />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-ink-500">
            Join StudyFlow and start organizing your studies.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Full Name"
            icon={User}
            autoComplete="name"
            error={errors.name?.message}
            {...register("name", { required: "Name is required" })}
          />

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
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
            })}
          />

          <Input
            label="Confirm Password"
            type="password"
            icon={Lock}
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value) => value === password || "Passwords do not match",
            })}
          />

          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-ink-200" />
          <span className="text-xs font-medium text-ink-400">OR</span>
          <div className="h-px flex-1 bg-ink-200" />
        </div>

        <p className="text-center text-sm text-ink-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary hover:text-primary-2">
            Login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

function StepDot({ active }) {
  return <div className={`h-2 w-2 rounded-full ${active ? "bg-primary" : "bg-ink-200"}`} />;
}

function StepBar() {
  return <div className="h-0.5 flex-1 max-w-8 rounded-full bg-ink-200" />;
}

export default Register;
