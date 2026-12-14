import { useEffect } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { fetchUsers } from "../store/usersSlice";

export default function Users() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.users);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        {t("users.title")}
      </h2>

      {status === "loading" && (
        <p className="text-gray-500 dark:text-gray-300">{t("users.loading")}</p>
      )}

      {status === "failed" && (
        <div className="flex flex-col items-start gap-2">
          <p className="text-red-500">
            {t("users.error")}: {error}
          </p>
          <button
            onClick={() => dispatch(fetchUsers())}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer"
          >
            {t("users.retry")}
          </button>
        </div>
      )}

      {status === "succeeded" && (
        <ul className="flex flex-col gap-2">
          {list.map((user) => (
            <li key={user.id}>
              <Link
                to={`/users/${user.id}`}
                className="flex justify-between items-center gap-2 p-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-blue-100 dark:hover:bg-gray-600"
              >
                <span className="font-semibold">{user.name}</span>
                <span className="text-sm text-gray-500 dark:text-gray-300">
                  {user.email}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
