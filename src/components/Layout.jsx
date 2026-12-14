import { NavLink, Outlet, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import Switcher from "./Switcher";
import { useAuth } from "../hooks/useAuth";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg ${isActive
    ? "bg-blue-500 text-white"
    : "bg-gray-200 text-black"
  }`;

export default function Layout() {
  const { t, i18n } = useTranslation();
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors duration-300">
      <header className="flex flex-wrap justify-between items-center gap-3 px-5 py-3 bg-white dark:bg-gray-900 shadow transition-colors duration-300">
        <nav className="flex flex-wrap items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            {t("nav.home")}
          </NavLink>
          <NavLink to="/users" className={linkClass}>
            {t("nav.users")}
          </NavLink>
          <NavLink to="/profile" className={linkClass}>
            {t("nav.profile")}
          </NavLink>

          {!token && (
            <>
              <NavLink to="/login" className={linkClass}>
                {t("nav.login")}
              </NavLink>
              <NavLink to="/register" className={linkClass}>
                {t("nav.register")}
              </NavLink>
            </>
          )}

          {token && (
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-lg bg-red-500 text-white cursor-pointer"
            >
              {t("nav.logout")}
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => changeLanguage("ru")}
            className={`px-3 py-2 rounded-lg ${i18n.language === "ru"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
              }`}
          >
            RU
          </button>

          <button
            onClick={() => changeLanguage("en")}
            className={`px-3 py-2 rounded-lg ${i18n.language === "en"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
              }`}
          >
            EN
          </button>

          <Switcher />
        </div>
      </header>

      <main className="p-5">
        <Outlet />
      </main>
    </div>
  );
}
