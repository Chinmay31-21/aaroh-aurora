export const TUTOR_URL = `${process.env.REACT_APP_BACKEND_URL}/api/`;

export const reveal = {
  hidden: { opacity: 0, y: 28, filter: "blur(12px)" },
  show: (i = 0) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] },
  }),
};
