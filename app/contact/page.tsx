'use client'
// import  react  from 'react';
import React, { useEffect, useState }  from 'react';
import { NextRequest, NextResponse } from 'next/server';
import { request } from 'http';

export default function Home() {
const [menuOpen, setMenu] = useState(true);
const [message_json, setMessageJson] = useState('');

function Open() {
  if (menuOpen == true) {
setMenu(false)
  } else {
    setMenu(true)
  }
}

function handleSubmit(e: any) {
 e.preventDefault();
 const form1 = e.target;
 const formData = new FormData(form1);
 const name_value = form1.querySelector('#name2').value;
 const email_value = form1.querySelector('#email2').value;
 const phone_value = form1.querySelector('#phone').value;
 const msg_1 = form1.querySelector('#message_2').value;

 const message_data = [{name: name_value, email: email_value, phone: phone_value, message: msg_1}];
 const message_json = JSON.stringify(message_data);
 setMessageJson(message_json);
 console.log(message_json);
 

 
alert(` Your inquiry has been received.`)
}

function handleSubmit_m(e: any) {
 e.preventDefault();
 const form1 = e.target;
 const formData = new FormData(form1);
 const name_value = form1.querySelector('#name').value;
 const email_value = form1.querySelector('#email').value;
 const phone_value = form1.querySelector('#phone').value;
 const msg_1 = form1.querySelector('#message').value;

 const message_data = [{name: name_value, email: email_value, phone: phone_value, message: msg_1}];
 const message_json = JSON.stringify(message_data);
 setMessageJson(message_json);
 console.log(message_json);
 

 
alert(` Your inquiry has been received.`)
}


useEffect(() => {
  if (!message_json) { return } else {
  fetch("https://form-api-production-c4152ec0.up.railway.app/api/submissions", {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: message_json
  });
  }
}, [message_json]);

// function sendMessage(message_json: string) {

// request({
//   hostname: 'localhost',
//   port: 3000,
//   path: '/api/send-message',
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json'
//   }
// }, (res) => {
//   res.on('data', (data) => {
//     console.log(data.toString());
//   });
//   res.on('end', () => {
//     console.log('Request completed');
//   });
// }).write(message_json);
// }

function Close() {
  setMenu(false)
}

return (
<div className="body">
        <div className="contact absolute text-lg md:right-10 right-0 top-10 text-blue-500 pb-5 px-10">
          <b>info@abihail.com</b></div>
    <div className="contact2 absolute text-md md:right-10 right-0 text-blue-500 pt-5 px-10">317-434-4235</div>
  <div className="header lg:grid md:mt-10 lg:pl-50">

    <div className="nav  lg:mx-auto"><div className="title lg:absolute px-5 left-100"><h2>Abihail P.</h2><h2 className="text-gray-400">Software Engineer</h2></div>
        <button className="ham  " onClick={Open}><img className="ham2 sm:hidden ml-85" src="g5.svg"></img></button>

    <img className="picture lg:absolute left-50 w-50" src="frame3.webp" />
    <div className="mobile">
    {!menuOpen && <div className="mobile-menu md:hidden mt-5">
    <a href="/" className="nav-1 px-3 text-xl font-semibold">Home</a><a href="/projects" className="nav-2 px5 text-xl font-semibold">About me</a><a href="#" className="nav-3 px-5 text-xl font-semibold">Blog</a><a href="/contact" className="nav-4 text-xl font-semibold">Contact</a></div>}
    <div className="menu "><a href="/" className="nav-1 px-5 text-xl font-semibold">Home</a><a href="/projects" className="nav-2 px5 text-xl font-semibold">About me</a><a href="#" className="nav-3 px-5 text-xl font-semibold">Blog</a><a href="/contact" className="nav-4 text-xl font-semibold">Contact</a></div>
    </div>
    </div>
    </div>
       <main>

    <div className="mobile-content mx-10 sm:hidden">
      
    <div className="work bg-white rounded-sm shadow-sm px-10 pt-5 my-10">
    <h1 className="font-semibold mx-auto my-7
    .5">Contact Me</h1>
   <div className="contact-mobile p-5 mx-auto bg-white">
  <form className="contact-1 block" onSubmit={handleSubmit}>
      
      <label className="name-label flex flex-col" htmlFor="name1">Name: <input id="name" className="name1 w-50 border-1 my-2 p-1"></input></label>
      <label className="email-label flex flex-col" htmlFor="email">E-mail: <input id="email" className="email1 w-50 border-1 my-2 p-1"></input></label>
      <label className="message-label my-5" htmlFor="message">Message: <span><br></br></span><textarea name="message" className="message-box w-50 h-25 p-5 my-2 border-1"></textarea></label>
      <button className="send-message bg-blue-100 p-2 rounded-sm shadow-sm mx-auto ml-10" type="submit">Send message</button>
  </form>
   </div>

</div>
</div>
<div className="content">
<div className="work bg-white rounded-sm shadow-sm px-10 pt-5 my-10">
<h1 className="font-semibold mx-auto my-7.5">Contact Me</h1>
<div className="contact px-10">
  <form onSubmit={handleSubmit} className="contact-2 block p-5 space-x-5">
      <label htmlFor="name" className="name-label flex flex-col my-2">Name: <input required id="name2" className="name_1 border-1 border-gray-300"></input></label>
      <label htmlFor="email" className="name-label flex flex-col my-2">Email: <input required id="email2" className="email_1 border-1 border-gray-300"></input></label>
      <label htmlFor="phone" className="name-label flex flex-col my-2">Phone: <input id="phone" className="phone_2 border-1 border-gray-300"></input></label>
      <label htmlFor="message_2" className="message-label flex flex-col mb-5">Message: <textarea required id="message_2" className="message-box border-1 border-gray-300"></textarea></label>
      <button className="send-message bg-blue-100 p-2 rounded-sm shadow-sm mx-auto ml-10" type="submit">Send message</button>

  </form>
</div>

</div>
</div>



  
    </main>
   
</div>

)


}