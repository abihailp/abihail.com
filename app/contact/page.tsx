'use client'
// import  react  from 'react';
import { useState }  from 'react';

export default function Home() {
const [menuOpen, setMenu] = useState(true);

function Open() {
  if (menuOpen == true) {
setMenu(false)
  } else {
    setMenu(true)
  }
}

function Close() {
  setMenu(false)
}

return (
<div className="body">
        <div className="contact absolute text-lg md:right-10 right-0 top-10  text-blue-500 pb-5 px-5">
          <b>info@abihail.com</b></div>
    <div className="contact2 absolute text-md md:right-10 right-0 text-blue-500 pt-5 px-5">317-434-4235</div>
  <div className="header grid lg:grid md:mt-10 lg:pl-50">

    <div className="nav  lg:mx-auto"><div className="title lg:absolute p-2 m-2 left-100"><h2>Abihail P.</h2><h2 className="text-gray-400">Software Engineer</h2></div>
        <button className="ham flex" onClick={Open}><img className="ham2 sm:hidden" width="60em" src="g5.svg"></img></button>
  </div>
    <img className="picture lg:absolute left-50  w-50" src="frame3.webp" />
    <div className="mobile">
    {!menuOpen && <div className="mobile-menu md:hidden mt-5">
    <a href="/" className="nav-1 px-3 text-xl font-semibold">Home</a><a href="/projects" className="nav-2 px5 text-xl font-semibold">About me</a><a href="#" className="nav-3 px-5 text-xl font-semibold">Blog</a><a href="/contact" className="nav-4 text-xl font-semibold">Contact</a></div>}
    <div className="menu "><a href="/" className="nav-1 px-5 text-xl font-semibold">Home</a><a href="/projects" className="nav-2 px5 text-xl font-semibold">About me</a><a href="#" className="nav-3 px-5 text-xl font-semibold">Blog</a><a href="/contact" className="nav-4 text-xl font-semibold">Contact</a></div>
    </div>
    </div>
       <main>

    <div className="mobile-content mx-10 sm:hidden">
      
    <div className="work bg-white rounded-sm shadow-sm px-10 pt-5 my-10">
    <h1 className="font-semibold mx-auto my-7
    .5">Contact Me</h1>
   <div className="contact-mobile p-5 mx-auto bg-white">
  <form className="contact-1 block">
      
      <label className="name-label" htmlFor="name1">Name: <span><br></br></span><input id="name" className="name1 w-50 border-1 my-2 p-1"></input></label>
      <label className="name-label" htmlFor="email">E-mail: <span><br></br></span><input id="email" className="email1 w-50 border-1 my-2 p-1"></input></label>
      <label className="message-label my-5" htmlFor="message">Message: <span><br></br></span><textarea name="message" className="message-box w-50 h-25 p-5 my-2 border-1"></textarea></label>
      <button className="send-message bg-blue-100 p-2 rounded-sm shadow-sm mx-auto ml-10" type="submit">Send message</button>
  </form>
   </div>

</div>
</div>
<div className="content">
<div className="work bg-white rounded-sm shadow-sm px-10 pt-5 my-10">
<h1 className="font-semibold mx-auto my-7.5">Contact Me</h1>
<div className="contact">
  {/* <form>
      <label htmlFor="name" ="name">Name: <input id="name" className="name"></input></label>
  </form> */}
</div>

</div>
</div>



  
    </main>
   
</div>

)


}