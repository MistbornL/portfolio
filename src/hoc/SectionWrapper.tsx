import React from "react";
import { motion } from "framer-motion";

import { styles } from "../style";
import { staggerContainer } from "../utils/motion";

type ComponentType = React.ComponentType;

const StarWrapper = (Component: ComponentType, idName: string) =>
  function HOC() {
    return (
      <motion.section
        variants={staggerContainer(0, 0)} // You can adjust the parameters as needed
        initial="hidden"
        whileInView="show"
        // "some" starts the animation as soon as any part of the section is on
        // screen. A fraction like 0.25 never triggers for sections taller than
        // four screens (the projects list on a phone), so they stayed hidden.
        viewport={{ once: true, amount: "some" }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className="hash-span" id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;
