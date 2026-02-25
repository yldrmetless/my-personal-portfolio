import { Variants } from "framer-motion";

export const transitions = {
    spring: {
        type: "spring",
        stiffness: 300,
        damping: 30,
    },
    smooth: {
        type: "tween",
        ease: "easeInOut",
        duration: 0.5,
    },
    stagger: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.2,
                },
            },
        } as Variants,
        item: {
            hidden: { opacity: 0, y: 30 },
            show: {
                opacity: 1,
                y: 0,
                transition: {
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                }
            },
        } as Variants,
    },
    viewport: {
        once: false,
        amount: 0.2,
        margin: "0px 0px -10% 0px"
    }
};
