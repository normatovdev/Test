import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";

export default function User() {
  const { id } = useParams();
  const { t } = useTranslation();

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        {t("users.userTitle")}
      </h2>

      <p className="text-gray-900 dark:text-white">
        {t("users.idFromUrl")} <span className="font-bold text-blue-500">{id}</span>
      </p>

      <Link to="/users" className="text-blue-500 hover:underline">
        {t("users.back")}
      </Link>
    </div>
  );
}
