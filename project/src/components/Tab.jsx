import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice';

const Tab = () => {

    const tabs = ['photos', 'videos', 'GIF']
    const dispatch = useDispatch();
    const activeTab = useSelector((state) => state.search.activeTab)

    return (
        <div className='flex gap-2 m-1'>
            {tabs.map(function (elem, idx) {
                return (<>
                    <button onClick={() => {
                        dispatch(setActiveTabs(elem))
                    }}
                        key={idx} className={`${activeTab == elem ? 'bg-purple-600/25' : 'bg-white/10'} border outline-none border-gray-500 rounded-md py-1 px-2 backdrop-blur-16xl cursor-pointer active:scale-98 hover:bg-white/15`}>
                        {elem}
                    </button>
                </>
                )
            })}
        </div>
    )
}

export default Tab