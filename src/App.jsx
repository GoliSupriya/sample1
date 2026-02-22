import React ,{useState,useEffect}from 'react'

const App = () => {

  const[title, setTitle] = useState("Default value");

  useEffect(() => {
    fetch("http://localhost:8080/hello")
    .then(response=>response.text())
    .then(text=>setTitle(text))
    .catch(error=>console.error("Error fetching title:", error))
  },[])

  return (
    <div>
      <h1>React+{title}</h1>
    </div>
  )
}

export default App
