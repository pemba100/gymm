import React from "react";
import { motion as Motion } from "framer-motion";
import backgroundImage from "../../assets/background.jpg";
import { Link } from "react-router-dom";

const Homeinterface = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">

      <div className="flex justify-end pr-6">
        <Motion.button
          whileHover={{ scale: 0.95 }}
          className="bg-white text-black px-4 py-2 rounded-sm text-lg font-semibold shadow-lg hover:bg-gray-200"
        >
          <Link to="/auth/Login">Login</Link>
        </Motion.button>
      </div>
    
      <section
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="backdrop-brightness-50 p-10 rounded-2xl">
          <Motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-4"
          >
            Build Your Perfect Physique
          </Motion.h1>

          <Motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg mb-6 max-w-xl"
          >
            Join our gym and take your fitness journey to the next level. Modern
            equipment, expert trainers, and a motivating environment.
          </Motion.p>

          <Motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-xl text-lg font-semibold shadow-lg hover:bg-yellow-500"
          >
            <Link to="/auth/Register">Join Now</Link>
          </Motion.button>
        </div>
      </section>

      <section className="py-20 px-10 bg-gray-800 text-center">
        <h2 className="text-4xl font-bold mb-10">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-8 bg-gray-700 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">🏋️ Modern Equipment</h3>
            <p>
              State-of-the-art machines designed for strength, endurance, and
              flexibility training.
            </p>
          </div>
          <div className="p-8 bg-gray-700 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">🔥 Expert Trainers</h3>
            <p>
              Certified fitness trainers to guide you through personalized
              workout plans.
            </p>
          </div>
          <div className="p-8 bg-gray-700 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4">
              💪 Motivating Environment
            </h3>
            <p>
              A friendly and energetic space that keeps you motivated to achieve
              your goals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-600 text-center">
        <h2 className="text-4xl font-bold mb-4">Achieve Your Fitness Goals</h2>
        <p className="text-lg mb-8 max-w-xl mx-auto">
          Transform your body, boost your energy, and unlock your full
          potential. Your journey starts today!
        </p>

        <div className="flex justify-center gap-8 flex-wrap">
          <div className="bg-white text-red-600 px-6 py-4 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold">50+</h3>
            <p>Certified Trainers</p>
          </div>
          <div className="bg-white text-red-600 px-6 py-4 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold">100+</h3>
            <p>Machines & Equipment</p>
          </div>
          <div className="bg-white text-red-600 px-6 py-4 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold">500+</h3>
            <p>Members Joined</p>
          </div>
        </div>

        <Motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-10 bg-white text-red-600 px-8 py-3 rounded-xl text-lg font-semibold shadow-lg hover:bg-gray-200"
        >
          <Link to="/auth/Register">Join Our Gym</Link>
        </Motion.button>
      </section>

      <footer className="py-6 bg-black text-center text-gray-400">
        © {new Date().getFullYear()} Gym . All rights reserved.
      </footer>
    </div>
  );
};

export default Homeinterface;
