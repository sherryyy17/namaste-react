


const heading1 = React.createElement("h1", {id: "heading"}, "Hello World!!!")
const child = React.createElement('div', {id: "child"}, heading1)
const parent = React.createElement('div', {id: "parent"}, child)

const root = ReactDOM.createRoot(document.getElementById("root")) //we have to create a root inside which we can render everything
root.render(parent) //to inject h1 inside root