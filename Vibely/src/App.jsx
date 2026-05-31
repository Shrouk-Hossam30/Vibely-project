import { Routes, Route } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import Login from './Pages/Login'
import Feed from './Pages/Feed'
import Messages from './Pages/Messages'
import Chatbox from './Pages/Chatbox'
import Connections from './Pages/Connections'
import Discover from './Pages/Discover'
import Profile from './Pages/Profile'
import Createpost from './Pages/Createpost'
import Layout from './Pages/Layout'
import Loading from './Components/Loading'
import {Toaster} from 'react-hot-toast'
const App = () => {
  const { user, isLoaded } = useUser()

  if (!isLoaded) return <Loading />

  return (
    <>
    <Toaster/>
    <Routes>
      <Route path='/' element={!user ? <Login /> : <Layout />}>
        <Route index element={<Feed />} />
        <Route path='messages' element={<Messages />} />
        <Route path='messages/:userId' element={<Chatbox />} />
        <Route path='connections' element={<Connections />} />
        <Route path='discover' element={<Discover />} />
        <Route path='profile' element={<Profile />} />
        <Route path='profile/:profileId' element={<Profile />} />
        <Route path='createpost' element={<Createpost />} />
      </Route>
    </Routes>
    </>
  )
}

export default App