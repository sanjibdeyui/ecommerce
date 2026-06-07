import React from 'react'
import styles from './button.module.css';
import { Link } from 'react-router-dom';


const Buttons = ({ linkPath = "", btnText = "Button", customebtnClass = "", btnStyle = "primary", isDisabled = false }) => {
    return (
        <>{linkPath === "" ? (
            // <button className={customebtnClass === "" ? styles.btnPrimary : '${styles.btnPrimary} ${customebtnClass}' }>{btnText}</button>
            <button className={customebtnClass === "" ? (btnStyle === "primary" ? styles.btnPrimary : styles.btnSecondery) : customebtnClass} disabled = {isDisabled}>{btnText}</button>
        ) : (
            <Link to={linkPath}>
                <button className={customebtnClass === "" ? (btnStyle === "primary" ? styles.btnPrimary : styles.btnSecondery) : customebtnClass} >{btnText}</button>
            </Link>
        )

        }
        </>
    )
}

export default Buttons