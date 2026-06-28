import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const navigate = useNavigate();

  const changeEventHandle = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  // submit handler ends here
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex justify-center items-center mt-10">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-xl border-2 border-amber-400 p-6 rounded-md"
        >
          <h1 className="font-bold text-3xl mb-5">Login</h1>

          <div className="mb-4">
            <Label>Email :</Label>
            <Input
              type="email"
              placeholder="...@gmail.com"
              name="email"
              onChange={changeEventHandle}
              value={input.email}
            />
          </div>

          <div className="mb-4">
            <Label>Password :</Label>
            <Input
              type="password"
              placeholder="Password"
              name="password"
              onChange={changeEventHandle}
              value={input.password}
            />
          </div>

          <div className="flex items-center gap-6 mt-5">
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="Student"
                checked={input.role === "Student"}
                onChange={changeEventHandle}
              />
              <Label>Student</Label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="Recruiter"
                checked={input.role === "Recruiter"}
              />
              <Label>Recruiter</Label>
            </div>
          </div>

          <Button className="w-full mt-6" type="submit">
            Login
          </Button>
          <span className="mt-5">
            Don't have an account?
            <Link to="/Signup" className="text-blue-400">
              Signup
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Login;
