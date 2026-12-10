import User from "./User.tsx"
import ToDo from "./ToDo.tsx"
import PostExample from "./PostExample.tsx"
import PutExample from "./PutExample.tsx"
import DeleteExample from "./DeleteExample.tsx"
function App() {
  return (
    <div>
      <h1>Welcome to Axios</h1>
      <User />
      <ToDo />
      <PostExample />
      <PutExample />
      <DeleteExample />
    </div>
  )
}

export default App
