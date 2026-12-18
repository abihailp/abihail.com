
'use client'
import { stringify } from 'querystring';
// import  react  from 'react';
import { SetStateAction, useState }  from 'react';

export default function Home() {
const [menuOpen, setMenu] = useState(true);
const [openModal, setModal] = useState(true);
const [head, setH] = useState('5rem');

const Images = [{ id: 1, src: "frame4.png"},
  { id: 2, src: "nlm.PNG"},
  {id: 3, src: "orlando.PNG"},
  {id: 4, src: "roadjump.PNG"},
  {id: 5, src: "image1.png"}];

const [activeIndex, setIndex] = useState<number | string>(Images[0].src)


//

function Open() {
  setH('12.5%');
  if (menuOpen == true) {
setMenu(false)
  } else {
    setH('7.5%');
    setMenu(true)
  }
}

function Close() {
  setMenu(true)
  setH('7.5%');
}

const var1 = [...Images]
let m2 = var1[1]
let m3 = var1[2]
let m4 = var1[3]
let m5 = var1[4]

function OpenModal(e:number) {
  var1.map(e => { return var1 
  })
  setIndex(e)
  setModal(false)
}




function CloseModal() {
  setModal(true)
}
let m1 = var1[Number(activeIndex)]
return (
<div className="body">
        <div className="contact absolute text-md md:right-10 right-0 top-7.5 text-blue-500 pb-5 px-10">
          <b>info@abihail.com</b></div>
    <div className="contact2 absolute text-md md:right-10 right-0 text-blue-500 pt-2.5 px-10">317-434-4235</div>
  <div className="header lg:max-h-0 h-60 sm:flex flex-col md:h-100 lg:grid md:mt-10 lg:pl-50" style={{minHeight: `${head}`}}>

    <div className="nav  lg:mx-auto"><div className="title lg:absolute px-5 left-100"><h2>Abihail P.</h2><h2 className="text-gray-400">Software Engineer</h2></div>
        <button className="ham  " onClick={Open}><img className="ham2 sm:hidden" src="g5.svg" width="50" alt="Menu"></img></button>

    <img className="picture lg:absolute left-50 w-45" src="frame3.webp" />
    <div className="mobile">
    {!menuOpen && <div className="mobile-menu md:hidden my-5">
    <a href="/" className="nav-1 px-3 text-xl font-semibold">Home</a><a href="/projects" className="nav-2 px5 text-xl font-semibold">About me</a><a href="#" className="nav-3 px-5 text-xl font-semibold">Blog</a><a href="/contact" className="nav-4 text-xl font-semibold">Contact</a></div>}
    <div className="menu "><a href="/" className="nav-1 px-5 text-xl font-semibold">Home</a><a href="/projects" className="nav-2 px5 text-xl font-semibold">About me</a><a href="#" className="nav-3 px-5 text-xl font-semibold">Blog</a><a href="/contact" className="nav-4 text-xl font-semibold">Contact</a></div>
    </div>
    </div>
    </div>
       <main>
         <div className="mobile-content sm:hidden  my-10">

      <div className="intro bg-white rounded-sm shadow-sm mb-10 w-95/100 mx-auto p-5">
      <h1 className="font-semibold text-3xl text-cyan-900 mx-auto">Game Dev - React, JS, C#</h1>
    <p className="text-md pt-5 mx-auto">Hi, my name is Abihail Petit-Frere. </p>
    <p className="text-md mx-auto">I am a software engineer from Miami, FL.</p>
    </div>
            <div className="work bg-white rounded-sm shadow-sm px-10 pt-5 my-10">
 <h1 className="font-semibold mx-auto my-7
    .5">Projects</h1>
    <ul className="text-md py-2">
      <li className="pt-2"><strong>CollabDocs - Live Document Editing & Collaboration</strong></li>
      <p className="font-semibold">12.2026</p>
      <p className="p-2.5 pl-10">A React application that allows users to edit and share documents using web UI. App allows file-uploading and shareable links.</p>
      <a href="https://google-docs-project-production.up.railway.app/"><strong className="text-blue-500 ">Collab Docs</strong></a>
      <a href="#"><img src="frame4.png" width="100%" className="my-5"/></a>
      {!openModal && <div className="base:hidden"><img src="frame4.png" width="100%" /></div>}
      <li className="pt-5"><strong>nolimits-marketing.com - Web Development</strong></li>
      <p className="font-semibold">07.2026</p>
      <p className="p-2.5 pl-10">An online business website written in TypeScript, CSS and HTML. Fully responsive with a custom designed backend API.</p>
      <a href="#" ><img src="nlm.PNG" width="100%"/></a>
      {!openModal && <div className="base:hidden"><img src="nlm.PNG" width="200%" /></div>}
      <li className="pt-5"><strong>Concert Tickets</strong></li>
      <p className="font-semibold">09.2026</p>
      <p className="py-2.5 pl-10"> Using React I created a ticket inventory checker, that uses Ticketmaster's API to check for event availability.</p>
      <img src="orlando.PNG" width="100%" />
      <li className="pt-5"><strong>Road Jump</strong></li>
      <p className="font-semibold">09.2026</p>
      <p className="pt-5 pl-10">Starting with React and Next.Js, I created a browser game where the objective is to get to other side of the street using the directional arrows as controls.</p>
      <img src="roadjump.PNG" width="100%" />
      <li className="pt-5"><strong>Portfolio Website</strong></li>
      <p className="font-semibold">10.2026</p>
      <p className="pl-10 pt-2.5">Using NextJs and plain CSS I created a portfolio website displaying all of my projects.</p>
      <li className="pt-5"><strong>Pix_ - 2D Game</strong></li>
      <p className="font-semibold">11.2026</p>
      <p className="py-5 pl-10">I created a game called Pix_ using a python like language that works on browser. 
        <img src="image1.svg" width='100%' className="pb-5"/> <a href="/Pix_.html" className="pl-15" >Click <strong> here </strong>to play.</a></p>
      </ul>
    </div></div>
    <div className="content w-full">
    <div className="section1 flex">

    <div className="page_1 pt-10">
      <div className="intro bg-white rounded-sm md:w-3/10 shadow-sm p-5 md:ml-60 mb-10">
    <h1 className="font-semibold text-3xl text-cyan-900 mx-auto">Game Dev - React, JS, C#</h1>
    <p className="text-md pt-5 mx-auto">Hi, my name is Abihail Petit-Frere. </p>
    <p className="text-md mx-auto">I am a software engineer from Miami, FL.</p>
    </div>
   
    <div className="work bg-white rounded-sm shadow-sm pt-5 pl-50 my-10 justify-end align-right mx-auto">
    <h1 className="font-semibold mx-auto my-7
    .5">Projects</h1>
    {!openModal && <div className="close"><button className="w-50 bg-blue-500 fixed top-25 right-50 text-white z-5000 rounded-sm"  onClick={CloseModal}><strong>Close</strong> x</button></div>}
    <ul className="text-md py-2 pl-50 mx-auto">
      <li className="pt-2"><strong>CollabDocs - Live Document Editing & Collaboration</strong></li>
      <p className="font-semibold">12.2026</p>
      <p className="p-2.5 pl-10">A React application that allows users to edit and share documents using web UI. App allows file-uploading and shareable links. </p>
      <a href="https://google-docs-project-production.up.railway.app/"><strong className="text-blue-500">Collab Docs</strong></a>
      <a href="#frame" onClick={((e) => OpenModal(0))}><img src="frame4.png" width="50%" className="my-5" /></a>
      <li className="pt-5"><strong>nolimits-marketing.com - Web Development</strong></li>
      <p className="font-semibold">07.2026</p>
      <p className="p-2.5 my-5">An online business website written in TypeScript, CSS and HTML. Fully responsive with a custom designed backend API.</p>
      <a href="#frame" onClick={((e) => OpenModal(1))}><img src="nlm.PNG" width="50%"/></a>
      <li className="pt-5"><strong>Concert Tickets</strong></li>
      <p className="font-semibold">09.2026</p>
      <p className="py-2.5 my-5"> Using React and CSS, I created a ticket inventory checker that uses Ticketmaster's API to check for concert availability.</p>
      <a href="#frame" onClick={((e) => OpenModal(2))}><img src="orlando.PNG" width="50%" /></a>
      <li className="pt-5"><strong>Road Jump</strong></li>
      <p className="font-semibold">09.2026</p>
      <p className="pb-5 mt-5">Starting with React and Next.Js, I created a browser game where the objective is to get to other side of the street using the directional arrows as controls.</p>
      <a href="#frame" onClick={((e) => OpenModal(3))}><img src="roadjump.PNG" width="50%" /></a>    
     
      <li className="pt-5"><strong>Portfolio Website</strong></li>
      <p className="font-semibold">10.2026</p>
      <p className="pl-10 py-2.5">Using NextJs and plain CSS I created a portfolio website displaying all of my projects.</p>
      <li className="pt-5"><strong>Pix_ - 2D Game</strong></li>
      <p className="font-semibold">11.2026</p>
      <p className="pb-5 my-5">I created a game called Pix_ using a python like language that works on browser.</p>
      <a href="#frame" onClick={((e) => OpenModal(4))}><img src="image1.png" width='50%' className="pb-5 pl-5"/> </a><a href="/Pix_.html" className="pl-15" >Click <strong> here </strong>to play.</a>
      

    </ul>
    
</div>
    </div>
 </div>
  </div>
  

{!openModal && <a href="#"><iframe id="frame" width="100%" height="1000px" src={m1.src} className="frame fixed bg-white/50 inset-0 z-20 w-80/100 top-25 mx-auto justify-center items-center"></iframe> </a>}
{openModal ?? close }
    </main>
   
</div>

)


}
