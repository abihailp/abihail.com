'use client'
import { JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from "react";
import { useState, useEffect } from 'react';
import { fetchServerResponse } from "next/dist/client/components/router-reducer/fetch-server-response";

let city_ = null;





export default function Search() {
const [search1_, setSearch] = useState('...Loading');
const [cityname, setCity] = useState('');
const [searchGo, setSearchGo] = useState(false)


const city_ = cityname;
let CityName1 = '';


const const1 = '&city=Indianapolis';


function search_(e: any) {
   e.preventDefault()
const search1 = e.target;
const formData = new FormData(search1);
const CityName1 = formData.get('city');
setCity("&city=".concat(String(CityName1)));
setSearchGo(true);
fetch('./concert/search/', {method: search1.method, body: cityname})
return cityname
};


console.log(search1_)

 useEffect(() => {    
   let ignore = false;
   
 async function fetching() { 
   await fetch('./concert/search/${Results}').then(json => { 
   setSearch('Loading...')})} 
 }, []);

//  if (CityName1 = '') {setSearch('Loading...')} 






  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">

        <h2>Events</h2>
        <form method="post" onSubmit={search_}>
        <label>City: <input type="text" name="city" className="border-1 border-blue-500 rounded-sm" /></label>
        <button type="submit" className="px-5 mx-1"> Search </button>
        </form>
    
        <ul>{search1_}</ul>
      </main>
    </div>
  );
}
