
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { decrement, increment } from './slice/counterSlice'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const handleIncrement = () => {

    dispatch(increment())
  }

  const handleDecrement = () => {
    dispatch(decrement())
  }


  return (
    <>
      <div className='bg-gray-400 w-[600px] px-[20px] py-[100px] mx-auto mt-[170px] rounded-2xl'>

        <div className='text-center text-3xl'>
          Count: {count}

        </div>

        <div className='text-center space-x-[10px] mt-[20px]'>

          <button className='bg-gray-600  hover:bg-cyan-950 px-[5px] py-[7px] rounded-[8px] text-white' onClick={handleIncrement}>Increment</button>
          <button className='bg-gray-600 hover:bg-cyan-950 px-[5px] py-[7px] rounded-[8px] text-white' onClick={handleDecrement}>Decrement</button>

        </div>


      </div>
    </>
  )
}

export default App
