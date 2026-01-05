// src/App.jsx
import ProfileCard from "./components/ProfileCard"

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>My Team Portfolio</h1>

      <ProfileCard
        name="Thanathip Kanyaboon"
        role="Student @ CEDT"
        bio="ง่วงนอนมากๆ"
      />
      <ProfileCard
        name="Max Verstappen"
        role="F1 Driver @ redbull"
        bio="World Champ"
      />
    </div>
  )
}

export default App
