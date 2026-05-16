function WaterTank() {

  const waterLevel = 72

  return (

    <div className="
      bg-slate-900
      mt-8
      p-8
      rounded-3xl
    ">

      <h2 className="
        text-3xl
        font-bold
        mb-6
        text-blue-400
      ">
        🚰 Water Tank Level
      </h2>

      <div className="
        w-full
        bg-slate-700
        h-[40px]
        rounded-full
        overflow-hidden
      ">

        <div
          className="
            bg-cyan-400
            h-full
            flex
            items-center
            justify-center
            text-black
            font-bold
            text-xl
          "
          style={{
            width: `${waterLevel}%`
          }}
        >

          {waterLevel}%

        </div>

      </div>

      <p className="
        mt-4
        text-slate-300
      ">
        Water tank currently stable and sufficient for irrigation.
      </p>

    </div>

  )
}

export default WaterTank