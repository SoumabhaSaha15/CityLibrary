import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type FC, useRef } from "react";
import { BiBook } from "react-icons/bi";
import {
  FaSearch,
  FaUserPlus,
  FaClock,
  FaUsers,
  FaChartLine,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

import RippleButton from "@/components/RippleButton";
import { gsap, ScrollTrigger, useGSAP } from "@/gsap";

const Home: FC = () => {
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const page = pageRef.current;
      if (!page) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]", page).forEach((section, index) => {
          gsap.fromTo(
            section,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: index === 0 ? "top 95%" : "top 85%",
                once: true,
              },
            },
          );
        });

        const featureCards = gsap.utils.toArray<HTMLElement>("[data-reveal-item]", page);
        if (featureCards.length > 0) {
          gsap.fromTo(
            featureCards,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: featureCards[0],
                start: "top 90%",
                once: true,
              },
            },
          );
        }
      });

      const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(refreshFrame);
        media.revert();
      };
    },
    { scope: pageRef },
  );

  const features = [
    {
      icon: <BiBook className="w-8 h-8" />,
      title: "Vast Collection",
      description: "Access over 100,000 books, journals, and digital resources",
    },
    {
      icon: <FaSearch className="w-8 h-8" />,
      title: "Smart Search",
      description: "Find exactly what you need with our intelligent search system",
    },
    {
      icon: <FaClock className="w-8 h-8" />,
      title: "24/7 Access",
      description: "Browse and reserve books anytime from anywhere",
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: "Community",
      description: "Join reading groups and literary events",
    },
  ];

  const stats = [
    { number: "100K+", label: "Books Available" },
    { number: "50K+", label: "Active Members" },
    { number: "1M+", label: "Books Borrowed" },
    { number: "24/7", label: "Online Access" },
  ];

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-linear-to-bl from-primary/50 via-secondary/50 to-accent/50 backdrop-blur-xl"
    >
      {/* Navbar */}
      <nav className="navbar bg-base-100 shadow-lg sticky top-0 z-50">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <RippleButton className="btn btn-circle btn-ghost">
              <GiHamburgerMenu className="w-5 h-5" />
            </RippleButton>
            <ul className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow-xl bg-base-100 rounded-box w-52">
              <li>
                <a href="#About">About</a>
              </li>
              <li>
                <a href="#Features">Features</a>
              </li>
              <li>
                <a href="#Contacts">Contacts</a>
              </li>
            </ul>
          </div>
          <Link to="/" className="btn btn-ghost text-xl gap-2">
            <BiBook className="w-6 h-6 text-accent" />
            <span className="font-bold bg-gradient-to-right from-primary to-secondary bg-clip-text">
              CityLibrary
            </span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1">
            <li>
              <a href="#About" className="hover:text-primary transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#Features" className="hover:text-primary transition-colors">
                Features
              </a>
            </li>
            <li>
              <a href="#Contacts" className="hover:text-primary transition-colors">
                Contacts
              </a>
            </li>
          </ul>
        </div>

        <div className="navbar-end gap-2">
          <RippleButton
            className="btn btn-ghost btn-sm sm:btn-md"
            onClick={() => {
              void navigate({ to: "/login" });
            }}
          >
            Sign In
          </RippleButton>
        </div>
      </nav>

      {/* About Section */}
      <div id="About" data-reveal className="hero min-h-[calc(100vh-4rem)] py-12 lg:py-0">
        <div className="hero-content flex-col lg:flex-row-reverse max-w-7xl px-4 gap-8 lg:gap-12">
          {/* Hero Image */}
          <div className="flex-1 relative">
            <div className="relative z-10">
              <img
                src={`${import.meta.env.BASE_URL}image.svg`}
                onLoad={() => ScrollTrigger.refresh()}
                alt="Library"
                className="rounded-lg shadow-2xl w-full max-w-lg mx-auto transform hover:scale-105 transition-transform duration-300"
              />
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-base-100 p-4 rounded-lg shadow-xl hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="avatar placeholder">
                    <div className="bg-accent text-accent-content rounded-lg w-12 items-center justify-center flex">
                      <FaChartLine size="20" />
                    </div>
                  </div>
                  <div>
                    <p className="font-bold">Reading Progress</p>
                    <p className="text-sm text-base-content/70">Track your journey</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-10 -right-10 w-32 h-32 bg-primary/10 blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 blur-3xl"></div>
          </div>

          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="badge badge-accent badge-lg mb-4 gap-2">
              <FaCheckCircle /> Trusted by 50,000+ Readers
            </div>

            <h1 className="text-5xl lg:text-5xl font-bold leading-tight mb-6 bg-linear-to-bl from-base-100/50 to-base-300/50 via-base-200/50 p-2 rounded-md">
              Your Gateway to
              <span className="block bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mt-2">
                Endless Knowledge
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-base-content/70 mb-8 max-w-2xl">
              Discover, borrow, and enjoy thousands of books from the comfort of your home. Join
              CityLibrary today and embark on your reading adventure.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <RippleButton
                className="btn btn-accent btn-lg gap-2 shadow-lg hover:shadow-xl"
                onClick={() => {
                  void navigate({ to: "/signup" });
                }}
              >
                Get Started Free
                <FaArrowRight />
              </RippleButton>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto lg:mx-0">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-accent">{stat.number}</div>
                  <div className="text-xs sm:text-sm text-base-content/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="Features" data-reveal className="bg-base-200/50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Why Choose <span className="text-accent">CityLibrary?</span>
            </h2>
            <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
              Experience the future of library management with features designed for modern readers
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                data-reveal-item
                className="card bg-base-100 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <div className="card-body items-center text-center">
                  <div className="bg-primary/10 p-4 rounded-box text-accent mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="card-title text-xl mb-2">{feature.title}</h3>
                  <p className="text-base-content/70">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div data-reveal className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card bg-linear-to-r from-primary to-secondary text-primary-content hover:shadow-lg">
            <div className="card-body items-center text-center py-12">
              <h2 className="card-title text-3xl lg:text-5xl font-bold mb-4">
                Ready to Start Reading?
              </h2>
              <p className="text-lg lg:text-xl opacity-90 mb-8 max-w-2xl">
                Join thousands of book lovers and get instant access to our entire collection
              </p>
              <div className="card-actions">
                <RippleButton
                  className="btn btn-lg bg-base-100 text-accent hover:bg-base-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  onClick={() => navigate({ to: "/signup" })}
                >
                  <FaUserPlus className="w-5 h-5" />
                  Create Free Account
                </RippleButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contacts */}
      <footer
        id="Contacts"
        data-reveal
        className="footer footer-center p-6 sm:p-10 bg-base-200/70 text-base-content"
      >
        <div className="w-full max-w-7xl">
          <div className="flex items-center justify-center gap-2 text-xl sm:text-2xl font-bold">
            <BiBook className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
            <span>CityLibrary</span>
          </div>
          <p className="max-w-md mt-2 text-sm sm:text-base px-4">
            Your trusted partner in knowledge discovery since 2024
          </p>
        </div>
        <div className="w-full">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-sm sm:text-base">
            <a className="link link-hover" href="#About">
              About
            </a>
            <a className="link link-hover" href="#Contacts">
              Contact
            </a>
          </div>
        </div>
        <div className="w-full">
          <p className="text-xs sm:text-sm text-center px-4">
            Copyright © 2024 - All rights reserved by CityLibrary
          </p>
        </div>
      </footer>
    </div>
  );
};

export const Route = createFileRoute("/")({
  component: Home,
});
