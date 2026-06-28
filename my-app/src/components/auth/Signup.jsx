import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";

const Signup = () => {
  const [input, setInput] = useState({
    fullName: "",
    phoneNumber: "",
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

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullName", input.fullName);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error.response?.status);
      console.log(error.response?.data);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <div>
        <Navbar />

        <div className="mb-4">
          <Label>Full Name :</Label>
          <Input
            type="text"
            placeholder="Full Name"
            name="fullName"
            value={input.fullName}
            onChange={changeEventHandle}
          />
        </div>

        <div className="mb-4">
          <Label>Email :</Label>
          <Input
            type="email"
            placeholder="Email"
            name="email"
            value={input.email}
            onChange={changeEventHandle}
          />
        </div>

        <div className="mb-4">
          <Label>Phone Number :</Label>
          <Input
            type="text"
            placeholder="Phone Number"
            name="phoneNumber"
            value={input.phoneNumber}
            onChange={changeEventHandle}
          />
        </div>

        <div className="mb-4">
          <Label>Password :</Label>
          <Input
            type="password"
            placeholder="Password"
            name="password"
            value={input.password}
            onChange={changeEventHandle}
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
              onChange={changeEventHandle}
            />
            <Label>Recruiter</Label>
          </div>
        </div>

        <div className="mb-4 mt-4">
          <Label>Profile Photo :</Label>
          <Input
            type="file"
            accept="image/*"
            onChange={(e) => setInput({ ...input, file: e.target.files?.[0] })}
          />
        </div>

        <Button className="w-full my-4" type="submit">
          Signup
        </Button>

        <p>
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </form>
  );
};

export default Signup;
