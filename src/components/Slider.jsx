
import { Carousel } from "antd";

export default function Slider() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <Carousel arrows autoplay infinite>
        <div>
          <div className="h-64 bg-green-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
            iPhone
          </div>
        </div>

        <div>
          <div className="h-64 bg-blue-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
            Samsung
          </div>
        </div>

        <div>
          <div className="h-64 bg-purple-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
            Xiaomi
          </div>
        </div>
      </Carousel>
    </div>
  );
}
