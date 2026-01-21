import {useState,useEffect} from 'react';
import { IoArrowUpCircle } from "react-icons/io5";

const QuickBtn = () => {

    const [isVisible, setIsVisible] = useState(false)
    const scrollTop = () => {
        window.scrollTo({top:0, behavior:"smooth"})
    }

    useEffect(()=>{
        const handleScroll = ()=>{
            setIsVisible(window.scrollY >500)
        }
        window.addEventListener('scroll',handleScroll)

        return ()=>{
            window.removeEventListener('scroll', handleScroll)
        }
    },[])

    return isVisible && (
        <div>
            <div className="quickBtn">
                <button className='top' onClick={scrollTop}>
                    <IoArrowUpCircle />
                    </button>
            </div>
        </div>
    );
};

export default QuickBtn;