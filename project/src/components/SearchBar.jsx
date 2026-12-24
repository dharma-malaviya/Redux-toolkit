import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {

    const [text, setText] = useState('')
    const dispatch = useDispatch();
    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(setQuery(text))
        setText('')
    }

    return (
        <div >
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
                className='flex gap-3 p-10'>
                <input onChange={(e) => {
                    setText(e.target.value);
                }}
                    value={text} type="text" placeholder='Search anything...' className='w-75 border outline-none bg-transparent border-gray-500 rounded-lg py-1 px-3' />
                <button className='border outline-none bg-white/10 border-gray-500 rounded-lg py-1 px-3 backdrop-blur-16xl cursor-pointer active:scale-98 hover:bg-white/15'>Search</button>
            </form>
        </div>
    )
}

export default SearchBar