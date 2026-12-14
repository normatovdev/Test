import { useEffect, useState } from 'react'
import TodoItem from '../components/TodoItem'
import { useTranslation } from "react-i18next";
import Avatar from "../components/Avatar";
import ProfileForm from "../components/ProfileForm";
import ProductCards from '../components/ProductCards'
import Slider from '../components/Slider'

const Home = () => {
  const [tasks, setTasks] = useState(
    () => JSON.parse(localStorage.getItem('tasks')) ?? []
  )
  const [inputValue, setInputValue] = useState('')

  useEffect(() => { localStorage.setItem('tasks', JSON.stringify(tasks)) }, [tasks])

  const addTask = () => {
    if (inputValue.trim() === '')
      return

    const newTask = {
      id: Date.now(),
      title: inputValue.trim(),
      completed: false,
    }

    setTasks([newTask, ...tasks])
    setInputValue('')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((el) => el.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((el) =>
      el.id === id
        ? { ...el, completed: !el.completed }
        : el
    ))
  }

  const { t } = useTranslation();

  return (
    <div className="flex justify-around items-start">
      <div className="order-1 mr-5 mt-3">
        <Avatar />
      </div>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white w-[40%] m-auto min-h-[80vh] p-[20px] rounded-xl shadow-xl transition-colors duration-300">

        <header className="flex justify-between items-center border-b">
          <h1 className="font-bold text-blue-500 text-[3em]">
            {t("title")}
          </h1>

          <div className="flex justify-center items-center gap-[10px]">
            <div className="flex flex-col justify-center items-center">
              <h3 className="font-bold text-[1.3em]">
                {t("today")}
              </h3>
              <p>9 {t("date")} 2026</p>
            </div>

            <span className="text-[2.5em]">🗓️</span>
          </div>
        </header>

        <section className="mt-5">
          <div className="flex justify-center items-center gap-2">
            <input
              type="text"
              placeholder={t("placeholder")}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addTask()
                }
              }}
              className="border border-gray-600 p-[10px] w-full h-[3em]"
            />

            <button
              onClick={addTask}
              className="bg-blue-500 text-white w-[50px] h-[49px] text-[2em] cursor-pointer"
            >
              +
            </button>
          </div>
        </section>

        <section className="flex flex-col items-start gap-[15px] mt-4">

          {tasks.length === 0 ? (
            <p className="m-auto mt-[200px] text-[25px] text-gray-600">
              {t("empty")}            </p>
          ) : (
            tasks.map((el) => (
              <TodoItem
                key={el.id}
                task={el}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          )}

        </section>

        <section className=' m-[100px_0]'>


          <ProductCards />
          <Slider />
          <ProfileForm />
        </section>

      </div>
    </div>
  )
}

export default Home
