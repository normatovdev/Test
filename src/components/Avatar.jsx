import { User} from "@boxicons/react";
import { useState } from "react";

export default function Avatar() {
  const [avatar, setAvatar] = useState(
    () => localStorage.getItem("avatar") || ""
  );

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Выберите изображение!");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Размер изображения не должен превышать 2 МБ");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const image = reader.result;

      setAvatar(image);
      localStorage.setItem("avatar", image);
    };

    reader.readAsDataURL(file);
  };

  const removeAvatar = () => {
    setAvatar("");
    localStorage.removeItem("avatar");
  };

  return (
    <div className="flex flex-col items-center gap-1">

      <label className="cursor-pointer">
        {avatar ? (
          <img
            src={avatar}
            alt="Avatar"
            className="w-18 h-18 rounded-full object-cover border-4 border-blue-500"
          />
        ) : (
          <div className="w-18 h-18 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-4xl">
            <User pack="filled" fill="#ffffff" size="md" />
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="hidden"
        />
      </label>

      {avatar && (
        <button
          onClick={removeAvatar}
          className="text-red-500 hover:text-red-700"
        >
          Удалить фотографию
        </button>
      )}

    </div>
  );
}
