'use client'
import { getRandomValues, randomInt } from "node:crypto";
import React, { KeyboardEvent } from "react";
import { useState, useEffect, useLayoutEffect } from "react"
import { createRoot } from "react-dom/client";
import { useRef } from "react";
import Document from "next/document";

declare const $: any;

// const ROW = 5
// const COL = 5
// const f_grid = (rows, cols) =>
//   Array.from({ length: rows }, () => Array(cols).fill(0));

export default function Game() {
const [gameStart, setGame] = useState(false);
const [score, scoreCount] = useState(0);
const [HUD, setHUD] = useState(false);
const container = useRef(null);
const [boundaries, setBoundaries] = useState(null);

// // const moves = {X, Y }



// // const [container, setContainer] = useState(() => f_grid(ROW, COL))
// let x = 0
// let y = 0 

// let t = 1
// let z = t + 1

// const [move, setMove] = useState(1);
// const [count, setCount] = useState(() => (0))


// function startGame() {
// setGame(true);


// }


// function transform() {
//    if (moves[1].id = 1) {
    
//    } else {}




// };

// let counter_x = x + 1

// // const direction = [...moves]

// function movement(e: KeyboardEvent) {
//   const move_change = (rowIDx, colIDx) => {
//   setContainer((prevContainer) =>
//     prevContainer.map((row, r) =>
//       r === rowIDx
//         ? row.map((cell, c) => (c === colIDx ? (cell === 0 ? 1 : 0) : cell))
//         : row
//     )
//   )
//   };
  
 
// }

// let UP = y
// let DOWN = y
// let LEFT = x
// let RIGHT = x
// const x_ = count

// const keys = {
//   ArrowDown: false,
//   ArrowLeft: false,
//   ArrowRight: false,
//   ArrowUp: false
// }


// let rotation = false


// function move_u(event) {
// const player = document.getElementById("player");
// const snake = document.getElementById("mt");
// const doc = document.getElementById("container");
// const gem = document.getElementById("get");




// var down = player.style.gridColumnStart
// var right = player.style.gridRowStart
// var left = player.style.gridColumnEnd
// var up = player.style.gridRowEnd




// let counter_y = y + 1
// if (counter_y == 10) {player.style.gridColumnStart = "2" ; player.style.transform = "rotate(.75turn)"; player.style.translate = "10px 0"; RIGHT += 2; counter_y = 0;}
// let counter_x = x + 1

// let c = 90
// let d = 180

// const speed = 50;

// console.log(x)
//   if (event.code === 'ArrowDown' && rotation == false) {
//     player.style.translate = `${z}px ${t}px`
//     player.style.gridRowStart = `${x}`
//     setCount(1)
//      setMove(0)
//      t += 25
//     x += 1
    

//   }
//   else if (event.code === 'ArrowDown' && rotation == true) {
//     mt.style.rotate = `${d}deg`
//     player.style.gridRowStart = `${x}`
//     rotation = false
//     setCount(1)
//     setMove(0)
//   } else { setMove(1)}

//   if (counter_x > 1) { player.style.gridRowStart = `${counter_x}` }
//   if (event.code === 'ArrowLeft') {
//   player.style.translate = `${z}px ${t}px`
//   x += 1
//   z += 1
//   } else { setMove(1)
// }
//  if (player.style.gridRowStart == String(1) && player.style.gridColumnStart == String(4)) {
//   counter_x = 0
//   setMove(1)
//   }
//   if (player.style.gridRowStart == String(-1)) {player.style.gridRowStart == String(1)}
//   if (event.code === 'ArrowRight' && rotation != true) {
//     setCount()
//      setMove(0)
//   player.style.gridColumnStart = `${x + 1}`
//   player.style.gridRowStart = `${counter_y}`
//   counter_y = 0
//   rotation = true
//   mt.style.rotate = `${c}deg`
//   } else if (event.code === 'ArrowRight' && rotation == true) {
//    z += 12
//    setCount()
//    setMove(0)
//   player.style.gridColumnStart = `${x}`
//   player.style.gridRowStart = "1"
//   x += 1
//  } else { setMove(1) }
// if (rotation == false ) {
//   mt.style.rotate = `${d}deg`
// } else if (rotation == true) {
//   mt.style.rotate = `${c}deg`
// }
// const player_loc = [player.style.gridColumnStart, player.style.gridRowStart]
// console.log(player_loc)
// if (player_loc == [7,1]) {player.style.gridColumnStart = "2"} setMove(0);
// if (player_loc == [2,3]) {player.style.gridRowStart = "4"} setMove(1);
//   if (player_loc == [3,1] && rotate) {player.style.gridColumnStart = "2"} setMove(0);
// if ( rotate == true && right == "1") {player.style.gridRowStart = "4"} setMove(0);
// const body = document.getElementById("container")

// body.style.overflow = "hidden";




// };
  return (
<div className="flex px-5 py-5 mx-auto">
  <main>     
    {!gameStart && (
        <div id="titlescreen" className="text-center">
          
        <h2 className="text-xl text-green-700 font-bold">Snake.o</h2>
        <button className="my-100 bg-blue-500 w-50 h-20 rounded-full shadow-md" >Start Playing </button>
        </div>
    )}
        {gameStart && ( <div id="container" ref={container} className="relative grid grid-cols-6 grid-rows-10 h-200 w-150 mx-auto z-5 bg-green-500/90 border-10 border-gray-500/70">
          <div id="player" className="player absolute col-span-2 row-span-1 top-0 left-0"><button id="mt" className="snake absolute w-10 bg-yellow-200/80 z-100 h-40 border-2 border-black mx-auto"></button></div><div id="get" className="food absolute top-0 left-0 h-10 w-10 bg-red-500  m-5"></div></div>
        )}</main>
    </div>
  );
}


