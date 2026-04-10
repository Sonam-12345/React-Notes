import React, { useState } from "react";
import { useForm } from "react-hook-form";

const UserForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  // const [formData, setFormData] = useState({
  //   username: "",
  //   email: "",
  //   password: "",
  //   comment: "",
  // });

  // const handleFormData = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));
  // };

  const userSubmit = (data) => {
    console.log(data);
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>User Form</h2>
      <form onSubmit={handleSubmit(userSubmit)}>
        <div>
          <label>Name</label>
          <input
            {...register("username", { required: "Username is required" })}
          />
          {errors.username && <span>{errors.username.message}</span>}
        </div>
        <div>
          <label>Age</label>
          <input
            {...register("age", {
              min: {
                value: 10,
                message: "Minimum age should be 10",
              },
              max: {
                value: 80,
                message: "Maximum age should be 80",
              },
            })}
          />
          {errors.age && <span>{errors.age.message}</span>}
        </div>
        <div>
          <label>Email</label>
          <input
            {...register("email", {
              required: "Email is required.",
            })}
          />
          {errors.email && <span>{errors.email.message}</span>}
        </div>
        <div>
          <label>Password</label>
          <input
            {...register("password", { required: "Enter password." })}
          ></input>
          {errors.password && <span>{errors.password.message}</span>}
        </div>
        <div>
          <label>Address</label>
          <input {...register("address")}></input>
        </div>
        <button>Submit</button>
      </form>

      {/* <form onSubmit={handleUserSubmit}>
        <div className="mb-3">
          <label htmlFor="exampleFormControlInput1" className="form-label">
            Username
          </label>
          <input
            type="username"
            name="username"
            className="form-control"
            onChange={handleFormData}
            placeholder="Ram"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleFormControlInput1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            name="email"
            className="form-control"
            onChange={handleFormData}
            placeholder="name@example.com"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleFormControlInput1" className="form-label">
            Password
          </label>
          <input
            type="password"
            name="password"
            className="form-control"
            onChange={handleFormData}
            placeholder="Ram@123"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleFormControlTextarea1" className="form-label">
            Comment
          </label>
          <textarea
            name="comment"
            className="form-control"
            id="exampleFormControlTextarea1"
            onChange={handleFormData}
            rows="3"
          ></textarea>
        </div>
        <button className="btn btn-success" type="submit">
          Submit
        </button>
      </form> */}
    </div>
  );
};

export default UserForm;
