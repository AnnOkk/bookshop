import Lottie from 'lottie-react';
import {animationData} from "../../assets/animation.js";


const Animation = ({ width = 150, height = 150 }) => {
    return (
        <div style={{ width, height }}>
            <Lottie animationData={animationData} loop={true} />
        </div>
    );
};

export default Animation;