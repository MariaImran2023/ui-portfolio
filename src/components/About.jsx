import React from 'react'
import about from '../assets/About.png'
import { motion } from "framer-motion"

const About = () => {
  return (
    <div id="About" className='mx-auto px-6 lg:px-10'>
      <div className='border-b border-neutral-900 pb-10'>
        <motion.h1
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: -100 }}
          transition={{ duration: 1 }}
          className='pt-14 lg:pt-20 mb-10 lg:mb-12 text-center text-4xl'
        >
          About <span className='text-blue-300'>Me</span>
        </motion.h1>
        <div className='flex flex-wrap'>
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2 lg:p-8"
          >
            <div className="flex items-center justify-center">
              <img className='w-3/4 lg:w-2/3 rounded-2xl' src={about} alt='About Me' />
            </div>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2"
          >
            <div className="flex justify-start p-10 lg:pl-0 lg:pt-8 text-base tracking-normal flex-col space-y-5">
              <p>
                I’m a UI/UX Designer with a strong foundation in front-end development, passionate about creating thoughtful, user-centric digital experiences. I specialize in crafting responsive and visually compelling interfaces using Figma, React.js, Tailwind CSS, and JavaScript, blending design precision with real-world functionality.
              </p>
              <p>
                What began as a love for pixel-perfect design and clean interfaces has evolved into a drive to design solutions that are not only beautiful, but intuitive and meaningful. I enjoy transforming complex ideas into seamless user journeys and interactive prototypes.
              </p>
              <p>
                With a background in Python (Flask) and hands-on experience integrating AI-powered features, I bring a unique perspective that bridges design and technology. I'm always exploring the evolving landscape of modern design tools and web technologies, and I thrive on building experiences that make a lasting impact.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default About
