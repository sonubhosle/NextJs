'use client'

import { motion, AnimatePresence } from "framer-motion";
import { 
  Leaf, 
  Zap, 
  Truck, 
  ShoppingBag, 
  ArrowRight, 

  TruckIcon as TruckFast,
  Shield,
  ShoppingCart,
} from "lucide-react";



const features = [
  { icon: Leaf, label: "Farm Fresh", desc: "Direct from local farms", color: "hsl(152 60% 42%)" },
  { icon: Zap, label: "Under 30 Min", desc: "Lightning fast delivery", color: "hsl(25 95% 55%)" },
  { icon: Truck, label: "Free Shipping", desc: "On orders $25+", color: "hsl(217.2 91.2% 59.8%)" },
  { icon: Shield, label: "Quality Guarantee", desc: "100% satisfaction", color: "hsl(142.1 76.2% 36.3%)" },
];



const Welcome = () => {


  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 1 }}
        exit={{ 
          opacity: 0,
          transition: { duration: 0.6, ease: "easeInOut" }
        }}
        className="relative flex min-h-screen bg-linear-to-br from-emerald-100 via-white to-rose-100 items-center justify-center overflow-hidden"
      
      >



        {/* Main content */}
        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center px-6 ">
          {/* Logo and brand */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 200, 
              damping: 15, 
              delay: 0.1 
            }}
            className="mb-12 flex flex-col items-center gap-6"
          >
            <div className="relative ">
               <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-6 items-center "

              >         
              <div className="px-5.5 py-5.5 border border-emerald-200 ring-4 ring-emerald-400/20 rounded-4xl  bg-white mt-3 flex items-center justify-center ">
                <ShoppingCart className="h-10 w-10 text-emerald-400"  />
              </div>

                <div className="">
                     <div className="text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-emerald-400 to-emerald-600">
                    Snapcart
                </div>
                <p className="mt-2 font-semibold text-slate-600 flex items-center gap-2"> 
                    <div className="w-2 h-2 rounded-full bg-emerald-400 ring-3 ring-emerald-400/20"></div>
                    Fastest Grocery Delivery App
                    </p>
                </div>
              </motion.h1>
           
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mb-10 max-w-2xl text-center"
          >
            <p  className="text-xl font-semibold md:text-2xl" >
              <span className="text-emerald-400" >Farm-Fresh Groceries</span> delivered 
              to your door in {''}
              <span  className=" text-orange-500" >
                under 30 minutes
              </span>
            </p>
          </motion.div>


          {/* Feature badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mb-6 flex flex-wrap justify-center gap-4"
          >
            {features.map((feat, i) => (
              <motion.div
                key={feat.label}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  delay: 1.1 + i * 0.12, 
                  type: "spring", 
                  stiffness: 200 
                }}
                className="group flex items-center bg-white gap-3 border border-slate-200 rounded-4xl px-6 py-3 shadow-2xl transition-all duration-300 hover:scale-105"
                
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-4xl transition-all duration-300 group-hover:scale-110">
                  <feat.icon className="h-5 w-5" style={{ color: feat.color }} />
                </div>
                <div className="text-left">
                  <div className="font-body text-sm font-bold" >
                    {feat.label}
                  </div>
                  <div  className="font-body text-xs"  >
                    {feat.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Loading section */}
         
          {/* CTA Button (appears near completion) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1,
              y: 0,
            }}
            className="mt-12"
          >
            <button
              className="group bg-linear-to-r from-emerald-400 to-emerald-600 text-white flex items-center gap-3 rounded-4xl px-8 py-4  font-bold transition-all duration-300 hover:gap-4 hover:shadow-2xl">
              <span>Enter Snapcart</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* Bottom gradient */}
        <div 
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: "linear-gradient(to top, hsl(var(--background)), transparent)"
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default Welcome;