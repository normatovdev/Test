import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";
import { API_URL } from "../api";

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setError("");

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Ошибка сервера");
      }

      const users = await response.json();

      const user = users.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (!user) {
        setError(t("auth.wrongData"));
        return;
      }

      const payload = btoa(JSON.stringify({ name: user.name }));
      login(`eyJhbGciOiJIUzI1NiJ9.${payload}.test`);
      navigate("/profile");
    } catch {
      setError(t("auth.serverError"));
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-col gap-4"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        {t("auth.loginTitle")}
      </h2>

      <div className="flex flex-col gap-1">
        <input
          type="email"
          placeholder={t("auth.email")}
          {...register("email", {
            required: t("auth.required"),
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: t("auth.emailInvalid"),
            },
          })}
          className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <input
          type="password"
          placeholder={t("auth.password")}
          {...register("password", {
            required: t("auth.required"),
            minLength: {
              value: 6,
              message: t("auth.passwordMin"),
            },
          })}
          className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white p-3 rounded-lg cursor-pointer"
      >
        {t("auth.loginButton")}
      </button>

      <p className="text-sm text-gray-500 dark:text-gray-300">
        {t("auth.noAccount")}{" "}
        <Link to="/register" className="text-blue-500 hover:underline">
          {t("nav.register")}
        </Link>
      </p>
    </form>
  );
}
