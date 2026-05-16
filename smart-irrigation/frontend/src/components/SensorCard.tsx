type Props = {
  title: string
  value: string
  color: string
}

function SensorCard({ title, value, color }: Props) {

  return (

    <div style={{
      background: "white",
      padding: "30px",
      borderRadius: "20px",
      boxShadow: "0px 5px 20px rgba(0,0,0,0.2)",
      textAlign: "center"
    }}>

      <h2>{title}</h2>

      <h1 style={{
        color: color,
        fontSize: "45px"
      }}>
        {value}
      </h1>

    </div>
  )
}

export default SensorCard