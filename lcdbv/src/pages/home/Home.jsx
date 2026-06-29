import React from "react";
import Hero from "./Hero";
import Products from "./Products";
import About from "./About";
import Testimonials from "./Testimonials";
import Contact from "./Contact";
import { useLoaderData } from "react-router-dom";

export const Home = () => {
  return (
    <>
      <Hero />
      <Products />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
};
