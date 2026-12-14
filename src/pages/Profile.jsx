import { jwtDecode } from "jwt-decode";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { t } = useTranslation();
  const { token } = useAuth();

  const getName = () => {
    try {
      return jwtDecode(token).name;
    } catch {
      return "";
    }
  };

  const name = getName();

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        {t("profile.title")}
      </h2>

      <p className="text-gray-900 dark:text-white">
        {t("profile.hello")}, <span className="font-bold text-blue-500">{name}</span>!
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-300 break-all">
        {t("profile.token")}: {token}
      </p>
    </div>
  );
}
