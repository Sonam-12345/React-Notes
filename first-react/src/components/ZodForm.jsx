import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const ZodForm = () => {
  const UserSchema = z
    .object({
      username: z
        .string()
        .min(5, "Minimum Name length should be 5.")
        .max(20, "Maximum Name length should be 20."),
      email: z.string().email(),
      password: z
        .string()
        .min(5, "Minimum password length should be 5.")
        .max(20, "Maximum password length should be 20."),
      confirm: z.string(),
    })
    .refine((data) => data.password === data.confirm, {
      message: "Passwords don't match",
      path: ["password"],
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UserSchema),
  });

  const userSubmit = (data) => {
    console.log(data);
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>User Form</h2>
      <form onSubmit={handleSubmit(userSubmit)}>
        <div>
          <label>Name</label>
          <input {...register("username")} />
          {errors.username && <span>{errors.username.message}</span>}
        </div>
        <div>
          <label>Age</label>
          <input {...register("age")} />
          {errors.age && <span>{errors.age.message}</span>}
        </div>
        <div>
          <label>Email</label>
          <input {...register("email")} />
          {errors.email && <span>{errors.email.message}</span>}
        </div>
        <div>
          <label>Password</label>
          <input {...register("password")}></input>
          {errors.password && <span>{errors.password.message}</span>}
        </div>
        <div>
          <label>Confirm Password</label>
          <input {...register("confirm")}></input>
          {errors.confirm && <span>{errors.confirm.message}</span>}
        </div>
        <div>
          <label>Address</label>
          <input {...register("address")}></input>
          {errors.address && <span>{errors.address.message}</span>}
        </div>
        <button>Submit</button>
      </form>
    </div>
  );
};

export default ZodForm;
