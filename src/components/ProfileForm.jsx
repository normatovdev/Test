import { useState } from "react";


function compressImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement("canvas");

      const maxSize = 400;

      let width = img.width;
      let height = img.height;

      if (width > height && width > maxSize) {
        height = height * maxSize / width;
        width = maxSize;
      } else if (height > maxSize) {
        width = width * maxSize / height;
        height = maxSize;
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      const compressed = canvas.toDataURL("image/jpeg", 0.5);

      URL.revokeObjectURL(url);

      resolve(compressed);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Не удалось обработать изображение"));
    };

    img.src = url;
  });
}


export default function ProfileForm() {
    const [name, setName] = useState("");
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    const handleFile = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        if (!selectedFile.type.startsWith("image/")) {
            alert("Выберите изображение!");
            return;
        }

        if (selectedFile.size > 300 * 1024) {
            alert("Фото должно быть меньше 300 КБ!");
            return;
        }

        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
    };

   
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name.trim() || !file) {
    alert("Введите имя и выберите фотографию!");
    return;
  }

  setLoading(true);

  try {
    const base64 = await compressImage(file);

    console.log("Размер Base64:", Math.round(base64.length / 1024), "КБ");

    const response = await fetch("https://6b1e6e1f7933f61bef1c0464.mockapi.io/Profiels", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name.trim(),
        avatar: base64,
      }),
    });

    const text = await response.text();

    if (!response.ok) {
      throw new Error(`Ошибка ${response.status}: ${text}`);
    }

    const data = JSON.parse(text);

    console.log("Успешно:", data);
    alert("Профиль сохранён!");

    setName("");
    setFile(null);
    setPreview("");

  } catch (error) {
    console.error("Ошибка:", error);
    alert(error.message);
  } finally {
    setLoading(false);
  }
};


    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-col gap-4"
        >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Создать профиль
            </h2>

            <input
                type="text"
                placeholder="Введите имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
            />

            {preview && (
                <img
                    src={preview}
                    alt="Preview"
                    className="w-28 h-28 rounded-full object-cover mx-auto"
                />
            )}

            <label className="cursor-pointer bg-gray-100 dark:bg-gray-700 p-3 rounded-lg text-center dark:text-white">
                Выбрать фотографию

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFile}
                    className="hidden"
                />
            </label>

            {file && (
                <p className="text-sm text-gray-500 dark:text-gray-300">
                    {file.name}
                </p>
            )}

            <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white p-3 rounded-lg"
            >
                {loading ? "Отправка..." : "Отправить"}
            </button>
        </form>
    );
}
