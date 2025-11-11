import { useState } from "react"

function IndexPopup() {
  const [data, setData] = useState("")

  return (
    <div
      style={{
        padding: 16,
        width: 300,
        height: 200
      }}>
      <h2>欢迎使用 Reddal</h2>
      <input onChange={(e) => setData(e.target.value)} value={data} />
      <a href="https://docs.plasmo.com" target="_blank">
        查看文档
      </a>
    </div>
  )
}

export default IndexPopup
