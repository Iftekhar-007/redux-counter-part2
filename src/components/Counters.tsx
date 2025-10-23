"use client"
import { RootState } from '@/app/store';
import { decrement, increment } from '@/features/counter/counterSlice';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const Counters = () => {

    
    const disPatch = useDispatch()

    const counters = useSelector((state:RootState)=>state.counters)

    const totalCount = counters.reduce((sum,acc)=> sum + acc.value,0)
    return (
        <div className='max-w-3xl items-center p-5 rounded-2xl mb-5'>

            {counters.map((c) => (
        <div
          key={c.id}
          className=" justify-between items-center p-4 rounded-xl"
        >
          <p className="text-xl font-medium">Counter {c.id}: {c.value}</p>

          <div className="flex gap-3">
            <button
              onClick={() => disPatch(increment(c.id))}
              className="bg-green-500 text-white px-4 py-2 rounded-lg"
            >
              +
            </button>
            <button
              onClick={() => disPatch(decrement(c.id))}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              -
            </button>
          </div>
        </div>
      ))}


      <div>
        <h2>Total count :{totalCount} </h2>
      </div>
            
        
            
        </div>
    );
};

export default Counters;