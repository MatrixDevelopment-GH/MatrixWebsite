import { Component } from "react";

import PropTypes from "prop-types";
import styles from "../../styles/Loader.module.css";

/**
 * The website page loader. Activates if `isLoading` prop is set to `true`, otherwise hides if value of `isLoading` prop is set to `false`.
 * @returns 
 */
export default class Loader extends Component {
    render() {
        return (
            <div className={this.props.isLoading ? styles.loader : styles.none}>
                <div className={styles.circle}></div>
                <div className={styles.circle}></div>
                <div className={styles.circle}></div>
                <div className={styles.circle}></div>
                <div className={styles.circle}></div>
            </div>
        );
    };
};

Loader.propTypes = {
    isLoading: PropTypes.bool.isRequired
};