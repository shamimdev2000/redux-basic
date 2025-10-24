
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
      <div className='bg-fuchsia-400 w-[300px] px-[20px] py-[50px] mx-auto'>

        <div className='text-center'>
          count: {count}

        </div>

        <div className='text-center space-x-[10px] mt-[20px]'>

          <button className='bg-blue-600 px-[5px] py-[7px] rounded-[8px] text-white' onClick={handleIncrement}>Increment</button>
          <button className='bg-blue-600 px-[5px] py-[7px] rounded-[8px] text-white' onClick={handleDecrement}>Decrement</button>

        </div>


      </div>
    </>
  )
}

export default App
