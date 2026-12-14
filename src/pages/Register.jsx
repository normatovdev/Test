import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { API_URL } from "../api";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(t("auth.emailInvalid"))
        .required(t("auth.required")),
      password: Yup.string()
        .min(6, t("auth.passwordMin"))
        .required(t("auth.required")),
    }),
    onSubmit: async (values) => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Ошибка сервера");
        }

        const users = await response.json();

        if (users.some((user) => user.email === values.email)) {
          alert(t("auth.emailExists"));
          return;
        }

        await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: values.email.split("@")[0],
            email: values.email,
            password: values.password,
          }),
        });

        alert(t("auth.registerSuccess"));
        navigate("/login");
      } catch {
        alert(t("auth.serverError"));
      }
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-col gap-4"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        {t("auth.registerTitle")}
      </h2>

      <div className="flex flex-col gap-1">
        <input
          type="email"
          placeholder={t("auth.email")}
          {...formik.getFieldProps("email")}
          className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
        />
        {formik.touched.email && formik.errors.email && (
          <p className="text-sm text-red-500">{formik.errors.email}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <input
          type="password"
          placeholder={t("auth.password")}
          {...formik.getFieldProps("password")}
          className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
        />
        {formik.touched.password && formik.errors.password && (
          <p className="text-sm text-red-500">{formik.errors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={formik.isSubmitting}
        className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white p-3 rounded-lg cursor-pointer"
      >
        {t("auth.registerButton")}
      </button>

      <p className="text-sm text-gray-500 dark:text-gray-300">
        {t("auth.haveAccount")}{" "}
        <Link to="/login" className="text-blue-500 hover:underline">
          {t("nav.login")}
        </Link>
      </p>
    </form>
  );
}
