import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { setPage } from "../redux/slices/navSlice";
import { useDispatch } from "react-redux";

const Home = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setPage("home"));
  }, []);
  return (
    <div className="max-w-7xl mx-auto pt-30 px-6">
      <div className="sm:flex justify-center items-center">
        <div className="flex-1/2">
          <div>
          <p className="text-amber-500 tracking-[5px] text-sm font-bold font-new">
            WELCOME TO CINEMA QUIZZARD
          </p>
          <h1 className="text-6xl lg:text-7xl font-black leading-tight mt-5">
            Are you a <br />
            CINEPHILE? <br />
            <span className="text-amber-500">
              Be a CINEPHILE
            </span>
          </h1>
          <p className="mt-8 text-lg text-black/60 leading-8 max-w-xl">
            Buddy, You can test your Movie and Anime with this website, Are you a <b className="text-amber-500">CINEPHILE</b>? lets check it 
          </p>
          <div className="flex items-center gap-4 mt-10">
            <Link
              to={"/user"}
              className="px-7 py-3 rounded-xl bg-amber-500 text-white font-semibold shadow-lg hover:scale-105 hover:bg-amber-600 transition-all duration-300"
            >
              Start Quiz
            </Link>
            <Link
              to={"/admin"}
              className="px-7 py-3 rounded-xl border border-amber-500 text-amber-500 font-semibold hover:bg-amber-500 hover:text-white transition-all duration-300"
            >
              Admin Panel
            </Link>
          </div>
        </div>
        </div>
        <div className="flex-1/2">
          <div className="mt-10">
            <h2 className="text-4xl font-black text-ink leading-tight">
              Which is the top IMDB rated movie?
            </h2>
            <div className="mt-8 space-y-4">
              <button className="w-full text-left p-5 rounded-2xl border border-ink/10 hover:border-amber-300 transition-all">
                The Godfather
              </button>
              <button className="w-full text-left p-5 rounded-2xl border-2 border-amber-500 bg-amber-50 transition-all">
                The Shawshank Redemption
              </button>
              <button className="w-full text-left p-5 rounded-2xl border border-ink/10 hover:border-amber-300 transition-all">
                The Dark Knight
              </button>
              <button className="w-full text-left p-5 rounded-2xl border border-ink/10 hover:border-amber-300 transition-all">
                The Godfather Part II
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;