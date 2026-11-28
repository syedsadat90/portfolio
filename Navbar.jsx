import { useState } from "react";
export default function Navbar(){
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <nav className="navbar"><div className="container nav-container">
  <a href="#home" className="logo" onClick={close}>Sadat<span>.</span></a>
  <button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle menu">☰</button>
  <ul className={`nav-links ${open?"active":""}`}>
   {["Home","About","Skills","Projects","Education","Contact"].map(x=><li key={x}><a href={"#"+x.toLowerCase()} onClick={close}>{x}</a></li>)}
  </ul><a href="#contact" className="nav-button">Let's Talk</a>
 </div></nav>}