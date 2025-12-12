import profilePic from './assets/usagi-chiikawa.gif'
import { useRef } from 'react'

function Card(){
    const cardRef = useRef(null)

    const handleMouseMove = (e) => {
        const card = cardRef.current
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateX = (y - centerY) / 10
        const rotateY = (centerX - x) / 10

        // Calculate percentage position for gradient
        const percentX = (x / rect.width) * 100
        const percentY = (y / rect.height) * 100

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
        card.style.setProperty('--x', `${percentX}%`)
        card.style.setProperty('--y', `${percentY}%`)
    }

    const handleMouseLeave = () => {
        const card = cardRef.current
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)'
        card.style.setProperty('--x', '50%')
        card.style.setProperty('--y', '50%')
    }

    return(
        <div
            ref={cardRef}
            className="card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="card-light-reflection"></div>
            <div className="card-glint"></div>
            <div className="card-sparkle"></div>
            <div className="card-content">
                <img className="card-image" src={profilePic} alt="profile picture"></img>
                <h2 className='card-title'> Napat</h2>
                <p className='card-text'>I make nothin haha</p>
            </div>
        </div>
    )
}

export default Card